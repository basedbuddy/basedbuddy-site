import 'server-only'
import { unstable_cache } from 'next/cache'
import { createAdminClient } from '@/lib/base-iq/server/supabase'
import type { MetricData } from './server/cache'
import { num } from './server/http'
import { pctChange } from './server/series'

export const TRACKED_METRICS = [
  'stock_mcap',
  'stock_volume',
  'x402_services',
  'ai_agent_mcap',
  'base_ecosystem_mcap',
] as const

/** CoinGecko already reports a real 24h change for these, so snapshots only fill 7d and 30d. */
const KEEP_SOURCE_24H = new Set(['ai_agent_mcap', 'base_ecosystem_mcap'])

export const HISTORY_DAYS = 91
const TABLE = 'pulse_snapshots'
const DAY_MS = 86_400_000
/** How far before the exact day a comparison snapshot may come from. */
const FALLBACK_DAYS = 2

export type SnapshotRow = { metric_id: string; day: string; value: number }
export type WriteMode = 'overwrite' | 'ignore'

/** UTC date key, for example 2026-12-04, `offset` days before today. */
export function dayKey(offset = 0, now = Date.now()) {
  return new Date(now - offset * DAY_MS).toISOString().slice(0, 10)
}

function client() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('Snapshot store: Supabase is not configured')
  }
  return createAdminClient()
}

/**
 * Saves one row per metric for today's UTC date. `overwrite` replaces an existing row so the
 * end of day value wins; `ignore` only inserts rows that do not exist yet.
 */
export async function writeSnapshots(values: Record<string, number>, mode: WriteMode) {
  const day = dayKey()
  const capturedAt = new Date().toISOString()
  const rows = Object.entries(values)
    .filter(([, value]) => Number.isFinite(value))
    .map(([metric_id, value]) => ({ metric_id, day, value, captured_at: capturedAt }))
  if (rows.length === 0) return []
  const { error } = await client()
    .from(TABLE)
    .upsert(rows, { onConflict: 'metric_id,day', ignoreDuplicates: mode === 'ignore' })
  if (error) throw new Error(`Snapshot store: ${error.message}`)
  return rows.map((row) => row.metric_id)
}

export async function readSnapshots(metricIds: readonly string[], days: number): Promise<SnapshotRow[]> {
  const { data, error } = await client()
    .from(TABLE)
    .select('metric_id, day, value')
    .in('metric_id', [...metricIds])
    .gte('day', dayKey(days))
    .order('day', { ascending: true })
  if (error) throw new Error(`Snapshot store: ${error.message}`)
  return (data ?? []).flatMap((row) => {
    const value = num(row.value)
    return value === null ? [] : [{ metric_id: String(row.metric_id), day: String(row.day), value }]
  })
}

/** Errors are thrown, never cached, so a missing table is retried on a later request. */
export const readTrackedSnapshots = unstable_cache(
  () => readSnapshots(TRACKED_METRICS, HISTORY_DAYS),
  ['pulse', 'snapshots', 'v1'],
  { revalidate: 600, tags: ['pulse', 'pulse:snapshots'] },
)

/** Live value compared with the snapshot from exactly N days earlier, or the nearest earlier one within 2 days. */
function baseFor(byDay: Map<string, number>, days: number) {
  for (let extra = 0; extra <= FALLBACK_DAYS; extra++) {
    const value = byDay.get(dayKey(days + extra))
    if (value !== undefined) return value
  }
  return null
}

/**
 * Metrics whose stored values must stay within this factor of the live value to be used. Older
 * rows can come from a different calculation, and comparing against them gives a false change.
 */
const MAX_DRIFT_FACTOR: Record<string, number> = { stock_mcap: 10 }

function isComparable(id: string, live: number | null, stored: number) {
  const factor = MAX_DRIFT_FACTOR[id]
  if (factor === undefined || live === null) return true
  if (!(live > 0) || !(stored > 0)) return false
  const ratio = stored / live
  return ratio <= factor && ratio >= 1 / factor
}

export function applyHistory(id: string, metric: MetricData, rows: SnapshotRow[]): MetricData {
  const live = metric.value
  const stored = rows.filter((row) => row.metric_id === id)
  const own = stored.filter((row) => isComparable(id, live, row.value))
  if (own.length < stored.length) {
    console.warn(
      `[pulse] ${id}: ignored ${stored.length - own.length} of ${stored.length} stored snapshots that differ from the live value ${live} by more than ${MAX_DRIFT_FACTOR[id]}x`,
    )
  }
  const today = dayKey()
  const byDay = new Map(own.map((row) => [row.day, row.value]))
  const past = own.filter((row) => row.day < today).map((row) => row.value)
  const change = (days: number) => pctChange(live, baseFor(byDay, days))

  return {
    ...metric,
    change24h: KEEP_SOURCE_24H.has(id) ? metric.change24h : change(1),
    change7d: change(7),
    change30d: change(30),
    series: live === null ? past : [...past, live],
    history: { since: own[0]?.day ?? null, strict: id in MAX_DRIFT_FACTOR },
  }
}
