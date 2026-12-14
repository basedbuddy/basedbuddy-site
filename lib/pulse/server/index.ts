import 'server-only'
import { unstable_cache } from 'next/cache'
import { after } from 'next/server'
import { cache } from 'react'
import { METRICS, type Metric, type PulseData, type PulseTables, type SourceStatus } from '../shared'
import {
  applyHistory,
  dayKey,
  readTrackedSnapshots,
  TRACKED_METRICS,
  writeSnapshots,
  type SnapshotRow,
} from '../snapshots'
import type { MetricData, SourceResult } from './cache'
import { getCoinGecko } from './coingecko'
import {
  getBasenamesFees,
  getChainFees,
  getDexVolume,
  getMerchantCheckout,
  getProtocols,
  getRwaHistory,
  getStablecoins,
  getTvl,
  getX402Volume,
} from './defillama'
import { getGrowthepie } from './growthepie'
import { agenteconomyEnabled, getAgentEconomy, getBasenamesTotal, getBazaar } from './misc'
import { getStockListing, getStockMarkets } from './stocks'

type Source = { name: string; run: () => Promise<SourceResult> }

function sources(includeAgentEconomy: boolean): Source[] {
  const list: Source[] = [
    { name: 'defillama-tvl', run: getTvl },
    { name: 'defillama-stablecoins', run: getStablecoins },
    { name: 'defillama-dex-volume', run: getDexVolume },
    { name: 'defillama-chain-fees', run: getChainFees },
    { name: 'defillama-protocols', run: getProtocols },
    { name: 'defillama-rwa-history', run: getRwaHistory },
    { name: 'defillama-coinbase-commerce', run: getMerchantCheckout },
    { name: 'defillama-x402', run: getX402Volume },
    { name: 'defillama-basenames-fees', run: getBasenamesFees },
    { name: 'growthepie', run: getGrowthepie },
    { name: 'coinbase-tokenized-stocks', run: getStockListing },
    { name: 'dexscreener', run: getStockMarkets },
    { name: 'coingecko', run: getCoinGecko },
    { name: 'coinbase-x402-bazaar', run: getBazaar },
    { name: 'alchemy-basenames', run: getBasenamesTotal },
  ]
  if (includeAgentEconomy) list.push({ name: 'agenteconomy', run: getAgentEconomy })
  return list
}

const FAILURE_COOLDOWN_MS = 60_000
const recentFailures = new Map<string, { error: string; at: number }>()

/** Runs one source in isolation. A recent failure is reused for a minute so a broken API is not hammered. */
async function runSource(source: Source) {
  const recent = recentFailures.get(source.name)
  if (recent && Date.now() - recent.at < FAILURE_COOLDOWN_MS) {
    return { status: { name: source.name, status: 'failed', error: recent.error } as SourceStatus }
  }
  try {
    const result = await source.run()
    recentFailures.delete(source.name)
    return { status: { name: source.name, status: 'ok', error: null } as SourceStatus, result }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    recentFailures.set(source.name, { error: message, at: Date.now() })
    console.error(`[pulse] ${source.name}: ${message}`)
    return { status: { name: source.name, status: 'failed', error: message } as SourceStatus }
  }
}

const SNAPSHOT_SOURCE = 'supabase-snapshots'
const LAZY_WRITE_INTERVAL_MS = 60 * 60_000
let lastLazyWrite = 0
let lastWriteError: string | null = null

/** Reads saved history. A failure leaves the tiles exactly as they are without history. */
async function loadSnapshots(): Promise<{ rows: SnapshotRow[] | null; status: SourceStatus }> {
  const recent = recentFailures.get(SNAPSHOT_SOURCE)
  if (recent && Date.now() - recent.at < FAILURE_COOLDOWN_MS) {
    return { rows: null, status: { name: SNAPSHOT_SOURCE, status: 'failed', error: recent.error } }
  }
  try {
    const rows = await readTrackedSnapshots()
    recentFailures.delete(SNAPSHOT_SOURCE)
    const status: SourceStatus = lastWriteError
      ? { name: SNAPSHOT_SOURCE, status: 'failed', error: lastWriteError }
      : { name: SNAPSHOT_SOURCE, status: 'ok', error: null }
    return { rows, status }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    recentFailures.set(SNAPSHOT_SOURCE, { error: message, at: Date.now() })
    console.error(`[pulse] ${SNAPSHOT_SOURCE}: ${message}`)
    return { rows: null, status: { name: SNAPSHOT_SOURCE, status: 'failed', error: message } }
  }
}

/**
 * Starts history before the first cron run by inserting today's row for any tracked metric that
 * has none yet. Never overwrites, runs after the response, at most once an hour per instance.
 */
function scheduleFirstWrite(data: Record<string, MetricData>, rows: SnapshotRow[]) {
  if (Date.now() - lastLazyWrite < LAZY_WRITE_INTERVAL_MS) return
  lastLazyWrite = Date.now()
  const today = dayKey()
  const saved = new Set(rows.filter((row) => row.day === today).map((row) => row.metric_id))
  const values: Record<string, number> = {}
  for (const id of TRACKED_METRICS) {
    const value = data[id]?.value
    if (value !== null && value !== undefined && !saved.has(id)) values[id] = value
  }
  if (Object.keys(values).length === 0) return
  after(async () => {
    try {
      await writeSnapshots(values, 'ignore')
      lastWriteError = null
    } catch (error) {
      lastWriteError = error instanceof Error ? error.message : 'Unknown error'
      console.error(`[pulse] ${SNAPSHOT_SOURCE} write: ${lastWriteError}`)
    }
  })
}

const MAX_CHANGE_PCT = 1000
const MIN_CHANGE_PCT = -90

/**
 * A change above +1000% or below -90% is far more likely a data problem than a real move. It is
 * dropped to n/a, the sparkline is hidden, and the values behind it are logged.
 */
function guardChanges(id: string, metric: MetricData): MetricData {
  const fields = [
    ['24h', 'change24h'],
    ['7d', 'change7d'],
    ['30d', 'change30d'],
  ] as const
  const guarded = { ...metric }
  let flagged = false
  for (const [range, field] of fields) {
    const change = metric[field]
    if (change === null || (change <= MAX_CHANGE_PCT && change >= MIN_CHANGE_PCT)) continue
    const live = metric.values?.[range] ?? metric.value
    const impliedBase = live === null || live === undefined ? null : live / (1 + change / 100)
    console.warn(
      `[pulse] ${id} ${range} change ${change.toFixed(1)}% is outside ${MIN_CHANGE_PCT}% to ${MAX_CHANGE_PCT}%, shown as n/a (live ${live}, implied comparison ${impliedBase})`,
    )
    guarded[field] = null
    flagged = true
  }
  return flagged ? { ...guarded, series: [] } : metric
}

const emptyTables: PulseTables = {
  protocols: null,
  rwa: null,
  stocks: null,
  newestStocks: null,
  aiAgents: null,
  gainers: null,
  losers: null,
}

async function buildPulse(): Promise<PulseData> {
  const includeAgentEconomy = agenteconomyEnabled()
  const [runs, snapshots] = await Promise.all([
    Promise.all(sources(includeAgentEconomy).map(runSource)),
    loadSnapshots(),
  ])

  const data: Record<string, MetricData> = {}
  const hidden = new Set<string>()
  const tables: PulseTables = { ...emptyTables }
  for (const run of runs) {
    if (!run.result) continue
    Object.assign(data, run.result.metrics)
    Object.assign(tables, run.result.tables)
    run.result.hidden?.forEach((id) => hidden.add(id))
  }

  if (snapshots.rows) {
    for (const id of TRACKED_METRICS) {
      if (data[id]) data[id] = applyHistory(id, data[id], snapshots.rows)
    }
  }

  for (const id of Object.keys(data)) data[id] = guardChanges(id, data[id])

  const metrics: Metric[] = []
  for (const def of METRICS) {
    if (def.agenteconomy && !includeAgentEconomy) continue
    if (hidden.has(def.id)) continue
    const { hideWhenUnavailable: _hide, agenteconomy: _flag, ...base } = def
    const found = data[def.id]
    if (found) {
      metrics.push({ ...base, ...found, scope: found.scope ?? def.scope, status: 'ok' })
    } else if (!def.hideWhenUnavailable) {
      metrics.push({
        ...base,
        value: null,
        change24h: null,
        change7d: null,
        change30d: null,
        series: [],
        asOf: null,
        fetchedAt: null,
        status: 'unavailable',
      })
    }
  }

  return {
    metrics,
    tables,
    sources: [...runs.map((run) => run.status), snapshots.status],
    generatedAt: new Date().toISOString(),
    agenteconomyEnabled: includeAgentEconomy,
  }
}

const PULSE_REVALIDATE_SECONDS = 120

/**
 * The one payload behind the page tiles, /api/pulse and the share card. It is built once per
 * window and shared, so every consumer sees the same values, ranges and generatedAt, even when
 * a source is down. A failed source shows as unavailable until the window rolls over.
 */
const getSharedPulse = unstable_cache(buildPulse, ['pulse', 'payload', 'v1'], {
  revalidate: PULSE_REVALIDATE_SECONDS,
  tags: ['pulse', 'pulse:payload'],
})

export const getPulse = cache(async (): Promise<PulseData> => {
  const pulse = await getSharedPulse()

  try {
    const rows = await readTrackedSnapshots()
    const byId = Object.fromEntries(pulse.metrics.map((metric) => [metric.id, metric]))
    scheduleFirstWrite(byId, rows)
  } catch {
    // History is optional. The payload above is already complete without it.
  }
  return pulse
})
