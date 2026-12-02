import 'server-only'

import { IGNORED_ADDRESSES, KNOWN_APPS } from '../known-apps'
import type { Period, TopApp } from '../shared'
import { tierFor, type Tier } from '../tiers'
import type { WalletTx } from './alchemy'

const DAY_MS = 86_400_000

export function periodRange(period: Period) {
  if (period === 'all') return { start: null, end: null }
  const year = Number(period)
  return { start: Date.UTC(year, 0, 1), end: Date.UTC(year + 1, 0, 1) }
}

function dayKey(ms: number) {
  return new Date(ms).toISOString().slice(0, 10)
}

function longestRun(days: string[]) {
  const sorted = [...days].sort()
  let best = 0
  let run = 0
  let previous: number | null = null
  for (const day of sorted) {
    const ms = Date.parse(`${day}T00:00:00Z`)
    run = previous !== null && ms - previous === DAY_MS ? run + 1 : 1
    best = Math.max(best, run)
    previous = ms
  }
  return best
}

function monthLabel(key: string, withYear: boolean) {
  const [year, month] = key.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en-US', {
    timeZone: 'UTC',
    month: 'long',
    ...(withYear ? { year: 'numeric' } : {}),
  })
}

export function formatWalletAge(firstMs: number | null, now = Date.now()) {
  if (firstMs === null) return null
  const days = Math.max(0, Math.floor((now - firstMs) / DAY_MS))
  if (days < 30) return `${days} ${days === 1 ? 'day' : 'days'}`
  const months = Math.floor(days / 30.44)
  if (months < 12) return `${months} ${months === 1 ? 'month' : 'months'}`
  return `${(days / 365.25).toFixed(1)} yrs`
}

export type ComputedStats = {
  totalTxs: number
  activeDays: number
  longestStreak: number
  busiestMonth: string | null
  topApps: TopApp[]
  distinctApps: number
  tier: Tier
}

export function computeStats(
  wallet: string,
  period: Period,
  transactions: WalletTx[],
  tokenContracts: ReadonlySet<string>,
): ComputedStats {
  const { start, end } = periodRange(period)
  const inPeriod = transactions.filter((tx) => {
    const ms = Date.parse(tx.timestamp)
    if (!Number.isFinite(ms)) return false
    return start === null || end === null || (ms >= start && ms < end)
  })

  // Zero value calls are almost always contract calls, while plain ETH sends to people carry value.
  const zeroValueTargets = new Set(
    inPeriod.filter((tx) => tx.zeroValue && tx.to).map((tx) => tx.to as string),
  )

  const days = new Set<string>()
  const months = new Map<string, number>()
  // Keyed by display name for known apps so the Uniswap and OpenSea addresses each count once.
  const apps = new Set<string>()
  const namedApps = new Map<string, TopApp>()

  for (const tx of inPeriod) {
    const day = dayKey(Date.parse(tx.timestamp))
    days.add(day)
    const month = day.slice(0, 7)
    months.set(month, (months.get(month) ?? 0) + 1)

    const address = tx.to
    if (!address || address === wallet) continue
    // Token approvals are zero value calls to token contracts, so tokens are never apps.
    if (IGNORED_ADDRESSES.has(address) || tokenContracts.has(address)) continue
    const knownName = KNOWN_APPS[address]
    if (!knownName && !zeroValueTargets.has(address)) continue

    apps.add(knownName ?? address)
    if (!knownName) continue
    const app = namedApps.get(knownName)
    if (app) {
      app.count += 1
    } else {
      namedApps.set(knownName, { address, label: knownName, count: 1 })
    }
  }

  const totalTxs = inPeriod.length

  let busiestKey: string | null = null
  for (const [key, count] of months) {
    if (busiestKey === null || count > (months.get(busiestKey) ?? 0)) busiestKey = key
  }

  const activeDays = days.size
  const distinctApps = apps.size

  return {
    totalTxs,
    activeDays,
    longestStreak: longestRun([...days]),
    busiestMonth: busiestKey ? monthLabel(busiestKey, period === 'all') : null,
    topApps: [...namedApps.values()].sort((a, b) => b.count - a.count).slice(0, 3),
    distinctApps,
    tier: tierFor(activeDays, distinctApps, period === 'all'),
  }
}
