import { parseAbi } from 'viem'

/* -------------------------------------------------------------------------- */
/* Network and contracts                                                      */
/* -------------------------------------------------------------------------- */

export const GM_CHAIN_ID = 8453
export const BASE_RPC_URL = 'https://mainnet.base.org'
export const SITE_URL = 'https://basedbuddy.dev'

export const BUDDY_GM_ADDRESS = '0x47788572d8f40df80E23da90B2111B408CeC0d77' as const
export const BUDDY_GM_BADGE_ADDRESS = '0xb1eaA8A791b8844701d71FF00E66F5DC4424C078' as const

export const buddyGmAbi = parseAbi([
  'function gm() external',
  'function players(address) view returns (uint32 gmCount, uint32 streak, uint32 bestStreak, uint32 lastDay)',
  'function totalGMs() view returns (uint256)',
  'event GM(address indexed user, uint32 gmCount, uint32 streak, uint32 day)',
])

export const buddyGmBadgeAbi = parseAbi([
  'function claim(uint8 tier) external',
  'function claimable(address) view returns (bool[4])',
  'function claimed(address, uint8) view returns (bool)',
  'function totalSupply() view returns (uint256)',
])

export const basescanAddressUrl = (address: string) =>
  `https://basescan.org/address/${address}`
export const BADGE_TOKEN_URL = `https://basescan.org/token/${BUDDY_GM_BADGE_ADDRESS}`

/* -------------------------------------------------------------------------- */
/* Card palette                                                               */
/* -------------------------------------------------------------------------- */

export const gmColors = {
  page: '#0b1020',
  card: '#121a30',
  stroke: '#2a3a66',
  panel: '#16203a',
  blue: '#0052ff',
  blueLight: '#4d8aff',
  green: '#3ddc97',
  greenDim: '#2a5c4c',
  muted: '#8fa0cc',
  light: '#cfd8ff',
  white: '#ffffff',
} as const

/* -------------------------------------------------------------------------- */
/* Players, days and tiers                                                    */
/* -------------------------------------------------------------------------- */

export type Player = {
  gmCount: number
  streak: number
  bestStreak: number
  lastDay: number
}

export const emptyPlayer: Player = { gmCount: 0, streak: 0, bestStreak: 0, lastDay: 0 }

export function toPlayer(raw: readonly [number, number, number, number]): Player {
  const [gmCount, streak, bestStreak, lastDay] = raw
  return { gmCount, streak, bestStreak, lastDay }
}

export const DAY_SECONDS = 86400

/** Contract day: floor(timestamp / 86400), in UTC. */
export function utcDay(nowMs = Date.now()) {
  return Math.floor(nowMs / 1000 / DAY_SECONDS)
}

export function msUntilNextUtcDay(nowMs = Date.now()) {
  return (utcDay(nowMs) + 1) * DAY_SECONDS * 1000 - nowMs
}

export function canGm(player: Player, today: number) {
  return player.lastDay !== today
}

export function activeStreak(player: Player, today: number) {
  if (player.gmCount === 0) return 0
  return player.lastDay === today || player.lastDay === today - 1 ? player.streak : 0
}

/** The last 7 UTC days ending today, oldest first. */
export function weekDays(player: Player, today: number) {
  const active = activeStreak(player, today)
  const from = player.lastDay - active + 1
  return Array.from({ length: 7 }, (_, i) => {
    const day = today - 6 + i
    return active > 0 && day >= from && day <= player.lastDay
  })
}

export type Tier = 0 | 1 | 2 | 3 | 4

export const tiers = [
  { tier: 1, name: 'Early Bird', milestone: 'First GM', days: 1, color: '#4d8aff' },
  { tier: 2, name: 'Morning Regular', milestone: '7 day streak', days: 7, color: '#3ddc97' },
  { tier: 3, name: 'Streak Master', milestone: '30 day streak', days: 30, color: '#b48cff' },
  { tier: 4, name: 'GM Legend', milestone: '100 day streak', days: 100, color: '#f5c542' },
] as const

export function tierFor(bestStreak: number): Tier {
  if (bestStreak >= 100) return 4
  if (bestStreak >= 30) return 3
  if (bestStreak >= 7) return 2
  if (bestStreak >= 1) return 1
  return 0
}

export function tierInfo(tier: Tier) {
  return tier === 0 ? null : tiers[tier - 1]
}

/* -------------------------------------------------------------------------- */
/* Addresses                                                                  */
/* -------------------------------------------------------------------------- */

const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/

export function isAddressLike(value: unknown): value is `0x${string}` {
  return typeof value === 'string' && ADDRESS_RE.test(value)
}

export function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

/* -------------------------------------------------------------------------- */
/* Card model, shared by the page and the share image                         */
/* -------------------------------------------------------------------------- */

export type CardModel = {
  /** Basename when the wallet has one, otherwise the short address. */
  address: string | null
  current: number
  best: number
  total: number
  week: boolean[]
  tier: Tier
  pill: string
}

export function cardModel(
  address: string | null,
  player: Player | null,
  today: number,
  emptyPill = 'Say GM to start',
  name: string | null = null,
): CardModel {
  const p = player ?? emptyPlayer
  const tier = tierFor(p.bestStreak)
  const info = tierInfo(tier)
  return {
    address: address ? (name ?? shortAddress(address)) : null,
    current: activeStreak(p, today),
    best: p.bestStreak,
    total: p.gmCount,
    week: weekDays(p, today),
    tier,
    pill: info ? info.name : emptyPill,
  }
}

/**
 * Changes whenever the card would change, so X fetches a fresh card instead of its cached one.
 * Uses the streak the card shows, which drops to 0 when a streak lapses.
 */
export function cardVersion(player: Player, today: number) {
  return `${activeStreak(player, today)}-${player.gmCount}-${player.lastDay}`
}

const withVersion = (path: string, version?: string) =>
  version ? `${path}?v=${encodeURIComponent(version)}` : path

/** Path to the card image, relative so it works on every host. */
export function cardPath(address: string, version?: string) {
  return withVersion(`/api/gm/card/${address.toLowerCase()}`, version)
}

export function shareUrl(address: string, version?: string) {
  return withVersion(`${SITE_URL}/onchain/gm/share/${address.toLowerCase()}`, version)
}

export function tweetUrl(address: string, player: Player, today: number) {
  const tier = tierInfo(tierFor(player.bestStreak))
  const text = [
    `gm Base 🟦 Day ${activeStreak(player, today)} on Buddy GM. ${tier ? tier.name : 'Early Bird'}.`,
    'Say yours with @Based_Buddy 👇',
  ].join('\n\n')
  const params = new URLSearchParams({ text, url: shareUrl(address, cardVersion(player, today)) })
  return `https://twitter.com/intent/tweet?${params.toString()}`
}
