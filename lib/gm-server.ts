import 'server-only'

import { unstable_cache } from 'next/cache'
import { createPublicClient, http, type PublicClient } from 'viem'
import { base } from 'viem/chains'
import { createAdminClient } from '@/lib/base-iq/server/supabase'
import {
  BASENAME_RESOLVER_ADDRESS,
  BASENAME_TTL_MS,
  basenameResolverAbi,
  basenameReverseNode,
  cleanBasename,
} from '@/lib/basename'
import {
  BASE_RPC_URL,
  BUDDY_GM_ADDRESS,
  activeStreak,
  buddyGmAbi,
  emptyPlayer,
  tierFor,
  toPlayer,
  utcDay,
  type Player,
  type Tier,
} from '@/lib/gm-config'

export const GM_BOARD_TAG = 'gm-leaderboard'
const MAX_PLAYERS = 2000
const MULTICALL_BATCH = 400

let client: PublicClient | undefined

function getClient() {
  if (!client) {
    const key = process.env.ALCHEMY_API_KEY
    const url = key ? `https://base-mainnet.g.alchemy.com/v2/${key}` : BASE_RPC_URL
    client = createPublicClient({ chain: base, transport: http(url) }) as PublicClient
  }
  return client
}

export function isGmBoardConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  )
}

export async function readPlayer(address: `0x${string}`): Promise<Player> {
  const raw = await getClient().readContract({
    address: BUDDY_GM_ADDRESS,
    abi: buddyGmAbi,
    functionName: 'players',
    args: [address],
  })
  return toPlayer(raw)
}

async function readPlayers(addresses: `0x${string}`[]): Promise<Player[]> {
  const results: Player[] = []
  for (let i = 0; i < addresses.length; i += MULTICALL_BATCH) {
    const batch = addresses.slice(i, i + MULTICALL_BATCH)
    const reads = await getClient().multicall({
      allowFailure: true,
      contracts: batch.map((address) => ({
        address: BUDDY_GM_ADDRESS,
        abi: buddyGmAbi,
        functionName: 'players' as const,
        args: [address] as const,
      })),
    })
    for (const read of reads) {
      results.push(
        read.status === 'success'
          ? toPlayer(read.result as readonly [number, number, number, number])
          : emptyPlayer,
      )
    }
  }
  return results
}

const nameCache = new Map<string, { name: string | null; at: number }>()

/** Basenames for the given addresses, cached for 5 minutes. Lookup failures resolve to null. */
export async function resolveNames(addresses: string[]): Promise<Map<string, string | null>> {
  const now = Date.now()
  const unique = [...new Set(addresses.map((address) => address.toLowerCase()))]
  const missing = unique.filter((address) => {
    const hit = nameCache.get(address)
    return !hit || now - hit.at > BASENAME_TTL_MS
  })

  if (missing.length > 0) {
    try {
      const reads = await getClient().multicall({
        allowFailure: true,
        contracts: missing.map((address) => ({
          address: BASENAME_RESOLVER_ADDRESS,
          abi: basenameResolverAbi,
          functionName: 'name' as const,
          args: [basenameReverseNode(address)] as const,
        })),
      })
      missing.forEach((address, i) => {
        const read = reads[i]
        const name = read?.status === 'success' ? cleanBasename(read.result) : null
        nameCache.set(address, { name, at: now })
      })
    } catch (error) {
      console.error('[gm] basenames', error)
    }
  }

  return new Map(unique.map((address) => [address, nameCache.get(address)?.name ?? null]))
}

export async function resolveName(address: string) {
  return (await resolveNames([address])).get(address.toLowerCase()) ?? null
}

export async function withNames<T extends BoardRow | null>(rows: T[]): Promise<T[]> {
  const present = rows.filter((row): row is NonNullable<T> => row !== null)
  if (present.length === 0) return rows
  const names = await resolveNames(present.map((row) => row.address))
  return rows.map((row) => (row ? { ...row, name: names.get(row.address) ?? null } : row))
}

export async function registerPlayer(address: `0x${string}`) {
  const { error } = await createAdminClient()
    .from('gm_players')
    .upsert({ address }, { onConflict: 'address', ignoreDuplicates: true })
  if (error) throw error
}

export type BoardRow = {
  rank: number
  address: string
  /** Basename, or null when the wallet has none. */
  name: string | null
  current: number
  best: number
  total: number
  tier: Tier
}

export type BoardPayload = {
  rows: BoardRow[]
  me: BoardRow | null
  playerCount: number
}

type Board = { rows: BoardRow[]; playerCount: number }

async function buildBoard(): Promise<Board> {
  const { data, count, error } = await createAdminClient()
    .from('gm_players')
    .select('address', { count: 'exact' })
    .limit(MAX_PLAYERS)
  if (error) throw error

  const addresses = (data ?? [])
    .map((row) => String(row.address).toLowerCase())
    .filter((address): address is `0x${string}` => /^0x[0-9a-f]{40}$/.test(address))

  const players = await readPlayers(addresses)
  const today = utcDay()

  const rows = addresses
    .map((address, i) => ({ address, player: players[i] }))
    .filter(({ player }) => player.gmCount > 0)
    .sort(
      (a, b) =>
        b.player.bestStreak - a.player.bestStreak || b.player.gmCount - a.player.gmCount,
    )
    .map(({ address, player }, i) => ({
      rank: i + 1,
      address,
      name: null,
      current: activeStreak(player, today),
      best: player.bestStreak,
      total: player.gmCount,
      tier: tierFor(player.bestStreak),
    }))

  return { rows, playerCount: count ?? addresses.length }
}

export const getBoard = unstable_cache(buildBoard, ['gm-board'], {
  revalidate: 60,
  tags: [GM_BOARD_TAG],
})
