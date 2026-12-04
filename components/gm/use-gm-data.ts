'use client'

import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { usePublicClient, useReadContract, useReadContracts } from 'wagmi'
import {
  BASENAME_RESOLVER_ADDRESS,
  BASENAME_TTL_MS,
  basenameResolverAbi,
  basenameReverseNode,
  cleanBasename,
} from '@/lib/basename'
import {
  BUDDY_GM_ADDRESS,
  BUDDY_GM_BADGE_ADDRESS,
  GM_CHAIN_ID,
  buddyGmAbi,
  buddyGmBadgeAbi,
  msUntilNextUtcDay,
  toPlayer,
  utcDay,
} from '@/lib/gm-config'
import type { BoardPayload } from '@/lib/gm-server'

const gm = { address: BUDDY_GM_ADDRESS, abi: buddyGmAbi, chainId: GM_CHAIN_ID } as const
const badge = { address: BUDDY_GM_BADGE_ADDRESS, abi: buddyGmBadgeAbi, chainId: GM_CHAIN_ID } as const

/** The current UTC contract day, updated at each 00:00 UTC rollover. */
export function useUtcDay() {
  const [today, setToday] = useState(() => utcDay())
  useEffect(() => {
    const timer = setTimeout(() => setToday(utcDay()), msUntilNextUtcDay() + 500)
    return () => clearTimeout(timer)
  }, [today])
  return today
}

/** The wallet's Basename on Base, or null when it has none. */
export function useBasename(address: `0x${string}` | undefined) {
  const client = usePublicClient({ chainId: GM_CHAIN_ID })
  return useQuery({
    queryKey: ['basename', address?.toLowerCase()],
    enabled: Boolean(address && client),
    staleTime: BASENAME_TTL_MS,
    gcTime: BASENAME_TTL_MS * 2,
    retry: 1,
    queryFn: async () => {
      if (!address || !client) return null
      try {
        const name = await client.readContract({
          address: BASENAME_RESOLVER_ADDRESS,
          abi: basenameResolverAbi,
          functionName: 'name',
          args: [basenameReverseNode(address)],
        })
        return cleanBasename(name)
      } catch {
        return null
      }
    },
  })
}

export function useTotals() {
  return useReadContracts({
    contracts: [
      { ...gm, functionName: 'totalGMs' },
      { ...badge, functionName: 'totalSupply' },
    ],
    allowFailure: false,
    query: { refetchInterval: 60_000 },
  })
}

export function usePlayer(address: `0x${string}` | undefined) {
  const query = useReadContract({
    ...gm,
    functionName: 'players',
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address) },
  })
  return { ...query, player: query.data ? toPlayer(query.data) : undefined }
}

export function useBadgeState(address: `0x${string}` | undefined) {
  return useReadContracts({
    contracts: address
      ? [
          { ...badge, functionName: 'claimable', args: [address] },
          { ...badge, functionName: 'claimed', args: [address, 1] },
          { ...badge, functionName: 'claimed', args: [address, 2] },
          { ...badge, functionName: 'claimed', args: [address, 3] },
          { ...badge, functionName: 'claimed', args: [address, 4] },
        ]
      : [],
    allowFailure: false,
    query: {
      enabled: Boolean(address),
      select: (data) => {
        const [claimable, ...claimed] = data as unknown as [readonly boolean[], ...boolean[]]
        return { claimable: [...claimable], claimed }
      },
    },
  })
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.error ?? 'Request failed')
  return body as T
}

export function useBoard(address: string | undefined) {
  const key = address ? `/api/gm/leaderboard?address=${address.toLowerCase()}` : '/api/gm/leaderboard'
  return useSWR<BoardPayload>(key, fetchJson, { revalidateOnFocus: false, keepPreviousData: true })
}

export async function registerGm(address: string) {
  await fetch('/api/gm/register', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ address }),
  }).catch(() => undefined)
}
