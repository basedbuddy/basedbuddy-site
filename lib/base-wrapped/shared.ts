import { TIER_NAMES, type Tier } from './tiers'

export const BASE_WRAPPED_PATH = '/offchain/base-wrapped'
export const SITE_URL = 'https://basedbuddy.dev'

export const PERIODS = ['2026', '2025', '2024', '2023', 'all'] as const
export type Period = (typeof PERIODS)[number]
export const DEFAULT_PERIOD: Period = '2026'

/** Pages fetched at most per lookup, 1,000 transactions each. */
export const MAX_PAGES = 5
export const PAGE_SIZE = 1000
export const TRUNCATED_LIMIT = MAX_PAGES * PAGE_SIZE

const WALLET = /^0x[a-fA-F0-9]{40}$/

export function isWallet(value: unknown): value is string {
  return typeof value === 'string' && WALLET.test(value)
}

export function isPeriod(value: unknown): value is Period {
  return typeof value === 'string' && (PERIODS as readonly string[]).includes(value)
}

export function periodLabel(period: Period) {
  return period === 'all' ? 'All Time' : period
}

export type TopApp = { address: string; label: string; count: number }

export type WrappedResult = {
  wallet: string
  period: Period
  totalTxs: number
  activeDays: number
  longestStreak: number
  walletAge: string | null
  busiestMonth: string | null
  topApps: TopApp[]
  distinctApps: number
  tier: Tier
  truncated: boolean
  computedAt: string
  schemaVersion?: number
}

/** Shown in the Top Apps slot when the wallet used no named apps. */
export function appsUsedText(distinctApps: number) {
  if (distinctApps <= 0) return 'None yet'
  return distinctApps === 1 ? '1 app used' : `${distinctApps} apps used`
}

/** Top Apps text for the stats grid: named apps only, never raw addresses. */
export function topAppsText(result: Pick<WrappedResult, 'topApps' | 'distinctApps'>) {
  return result.topApps.length > 0
    ? result.topApps.map((app) => app.label).join(', ')
    : appsUsedText(result.distinctApps)
}

export type NoActivityResult = {
  wallet: string
  period: Period
  noActivity: true
}

export type LookupResponse = WrappedResult | NoActivityResult

export function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function formatTxs(result: Pick<WrappedResult, 'totalTxs' | 'truncated'>) {
  return result.truncated
    ? `${TRUNCATED_LIMIT.toLocaleString('en-US')}+`
    : result.totalTxs.toLocaleString('en-US')
}

export function formatStreak(days: number) {
  return `${days} ${days === 1 ? 'day' : 'days'}`
}

export const tierName = (tier: Tier) => TIER_NAMES[tier]

/** Card images are cached by URL, so the version (computedAt in epoch ms) makes a new lookup load a new image. */
export function cardPath(wallet: string, period: Period, version?: number) {
  const path = `/api/base-wrapped/card?wallet=${encodeURIComponent(wallet)}&period=${period}`
  return version !== undefined && Number.isFinite(version) ? `${path}&v=${version}` : path
}

/** Epoch milliseconds of a result's computedAt, or undefined when it is missing or invalid. */
export function cardVersion(result: Pick<WrappedResult, 'computedAt'> | null | undefined) {
  const version = result?.computedAt ? Date.parse(result.computedAt) : Number.NaN
  return Number.isFinite(version) ? version : undefined
}

export const sharePath = (wallet: string, period: Period) =>
  `${BASE_WRAPPED_PATH}/share/${encodeURIComponent(wallet)}/${period}`

export const shareUrl = (wallet: string, period: Period) =>
  `${SITE_URL}${sharePath(wallet, period)}`

export function tweetUrl(result: WrappedResult) {
  const text = `My Base Wrapped ${periodLabel(result.period)}: ${formatTxs(result)} transactions, ${result.activeDays} active days, and I reached ${tierName(result.tier)} on @Based_Buddy's Base Wrapped 🟦\n\nWhat tier are you?`
  const params = new URLSearchParams({
    text,
    url: shareUrl(result.wallet, result.period),
  })
  return `https://twitter.com/intent/tweet?${params.toString()}`
}

export const ERROR_MESSAGES = {
  invalid: 'That does not look like a Base wallet address',
  rateLimited: 'Easy there, try again in a bit',
  busy: 'Base Wrapped is busy right now, try again tomorrow',
  generic: 'Could not load Base Wrapped, try again',
} as const

export const noActivityMessage = (period: Period) =>
  `No Base activity found for this wallet in ${periodLabel(period)}`
