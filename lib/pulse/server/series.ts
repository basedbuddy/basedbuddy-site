import 'server-only'
import type { Metric, Range } from '../shared'
import { RANGE_DAYS, RANGES } from '../shared'

/** [unix seconds at 00:00 UTC, value] */
export type Point = [number, number]

export const DAY = 86400
const MAX_SERIES = 90

export function startOfUtcDay(ms = Date.now()) {
  return Math.floor(ms / 1000 / DAY) * DAY
}

const toDay = (seconds: number) => Math.floor(seconds / DAY) * DAY

/** Keeps finite values for days before today (UTC), sorted, one point per day. */
export function completeDays(points: Point[], nowMs = Date.now()): Point[] {
  const today = startOfUtcDay(nowMs)
  const byDay = new Map<number, number>()
  for (const [t, v] of points) {
    if (!Number.isFinite(t) || !Number.isFinite(v)) continue
    const day = toDay(t)
    if (day < today) byDay.set(day, v)
  }
  return [...byDay.entries()].sort((a, b) => a[0] - b[0])
}

export function pctChange(current: number | null, previous: number | null) {
  if (current === null || previous === null || previous <= 0) return null
  return ((current - previous) / previous) * 100
}

function valueAt(points: Point[], day: number) {
  const hit = points.find(([t]) => t === day)
  return hit ? hit[1] : null
}

export const isoDay = (seconds: number) => new Date(seconds * 1000).toISOString()

type Computed = Pick<Metric, 'value' | 'values' | 'change24h' | 'change7d' | 'change30d' | 'series' | 'asOf'>

const changeKey: Record<Range, 'change24h' | 'change7d' | 'change30d'> = {
  '24h': 'change24h',
  '7d': 'change7d',
  '30d': 'change30d',
}

/** Point in time series: latest complete day, compared with the day N days earlier. */
export function levelMetric(points: Point[], live?: { value: number; asOf: string }): Computed {
  const last = points.at(-1)
  if (!last && !live) throw new Error('no complete days in series')
  const result: Computed = {
    value: live ? live.value : last![1],
    change24h: null,
    change7d: null,
    change30d: null,
    series: points.slice(-MAX_SERIES).map(([, v]) => v),
    asOf: live ? live.asOf : isoDay(last![0]),
  }
  for (const range of RANGES) {
    const days = RANGE_DAYS[range]
    // A live value is compared with the daily snapshot N days before today; a daily value with the day N earlier.
    const base = (live ? startOfUtcDay() : last![0]) - days * DAY
    result[changeKey[range]] = pctChange(result.value, valueAt(points, base))
  }
  if (live) result.series = [...result.series.slice(-(MAX_SERIES - 1)), live.value]
  return result
}

/** Sum series: each range sums its last N complete days and compares with the N days before. */
export function flowMetric(points: Point[]): Computed {
  const last = points.at(-1)
  if (!last) throw new Error('no complete days in series')
  const end = last[0]
  const sumWindow = (fromExclusive: number, toInclusive: number, expected: number) => {
    const inWindow = points.filter(([t]) => t > fromExclusive && t <= toInclusive)
    return inWindow.length === expected ? inWindow.reduce((sum, [, v]) => sum + v, 0) : null
  }
  const values: Partial<Record<Range, number | null>> = {}
  const result: Computed = {
    value: last[1],
    values,
    change24h: null,
    change7d: null,
    change30d: null,
    series: points.slice(-MAX_SERIES).map(([, v]) => v),
    asOf: isoDay(end),
  }
  for (const range of RANGES) {
    const days = RANGE_DAYS[range]
    const current = sumWindow(end - days * DAY, end, days)
    const previous = sumWindow(end - 2 * days * DAY, end - days * DAY, days)
    values[range] = current
    result[changeKey[range]] = pctChange(current, previous)
  }
  return result
}
