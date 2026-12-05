import 'server-only'
import type { ProtocolRow, TableBlock } from '../shared'
import { cached, type SourceResult } from './cache'
import { getJson, nowIso, num, requireShape } from './http'
import {
  completeDays,
  DAY,
  flowMetric,
  levelMetric,
  pctChange,
  startOfUtcDay,
  type Point,
} from './series'

const REVALIDATE = 600
const FEE_TO_VOLUME = 100

type ChartPoint = [number | string, number | string]
type BreakdownPoint = [number | string, Record<string, Record<string, number | string>> | null]

const toPoints = (chart: ChartPoint[]): Point[] =>
  chart.map(([t, v]) => [Number(t), num(v) ?? Number.NaN])

/** Sums one chain's entries per day from a totalDataChartBreakdown. Days without the chain are skipped. */
function chainPoints(breakdown: BreakdownPoint[], chain: string): Point[] {
  const points: Point[] = []
  for (const [t, byChain] of breakdown) {
    const entry = byChain?.[chain]
    if (!entry) continue
    const sum = Object.values(entry).reduce<number>((total, v) => total + (num(v) ?? 0), 0)
    points.push([Number(t), sum])
  }
  return points
}

export const getTvl = cached('llama-tvl', REVALIDATE, async (): Promise<SourceResult> => {
  const label = 'DefiLlama TVL'
  const rows = await getJson<{ date: number; tvl: number }[]>(
    'https://api.llama.fi/v2/historicalChainTvl/Base',
    label,
  )
  requireShape(Array.isArray(rows) && rows.length > 0, label, 'expected a daily array')
  const points = completeDays(rows.map((row) => [Number(row.date), num(row.tvl) ?? Number.NaN]))
  return { metrics: { tvl: { ...levelMetric(points), fetchedAt: nowIso() } } }
})

export const getStablecoins = cached('llama-stables', REVALIDATE, async (): Promise<SourceResult> => {
  const label = 'DefiLlama stablecoins'
  const [chains, chart] = await Promise.all([
    getJson<{ name: string; totalCirculatingUSD?: { peggedUSD?: number } }[]>(
      'https://stablecoins.llama.fi/stablecoinchains',
      label,
    ),
    getJson<
      {
        date: string | number
        totalCirculatingUSD?: { peggedUSD?: number }
        totalCirculating?: { peggedUSD?: number }
      }[]
    >('https://stablecoins.llama.fi/stablecoincharts/Base', label),
  ])
  requireShape(Array.isArray(chains) && Array.isArray(chart), label, 'expected arrays')
  const live = num(chains.find((chain) => chain.name === 'Base')?.totalCirculatingUSD?.peggedUSD)
  requireShape(live !== null && live > 0, label, 'Base totalCirculatingUSD.peggedUSD')

  const fetchedAt = nowIso()
  const points = completeDays(
    chart.map((entry) => [
      Number(entry.date),
      num(entry.totalCirculatingUSD?.peggedUSD) ?? num(entry.totalCirculating?.peggedUSD) ?? Number.NaN,
    ]),
  )
  const supply = levelMetric(points, { value: live, asOf: fetchedAt })

  const today = startOfUtcDay()
  const snapshot = (days: number) => points.find(([t]) => t === today - days * DAY)?.[1] ?? null
  const delta = (days: number) => {
    const base = snapshot(days)
    return base === null ? null : live - base
  }
  const net = {
    ...supply,
    value: delta(1),
    values: { '24h': delta(1), '7d': delta(7), '30d': delta(30) },
    change24h: pctChange(live, snapshot(1)),
    change7d: pctChange(live, snapshot(7)),
    change30d: pctChange(live, snapshot(30)),
  }

  return {
    metrics: {
      stablecoin_supply: { ...supply, fetchedAt },
      stablecoin_net_change: { ...net, fetchedAt },
    },
  }
})

async function overviewChart(url: string, label: string) {
  const data = await getJson<{ totalDataChart?: ChartPoint[] }>(url, label)
  requireShape(Array.isArray(data?.totalDataChart) && data.totalDataChart.length > 0, label, 'totalDataChart')
  return completeDays(toPoints(data.totalDataChart))
}

export const getDexVolume = cached('llama-dex', REVALIDATE, async (): Promise<SourceResult> => {
  const points = await overviewChart(
    'https://api.llama.fi/overview/dexs/Base?excludeTotalDataChartBreakdown=true',
    'DefiLlama DEX volume',
  )
  return { metrics: { dex_volume: { ...flowMetric(points), fetchedAt: nowIso() } } }
})

export const getChainFees = cached('llama-fees', REVALIDATE, async (): Promise<SourceResult> => {
  // The daily chart is needed for sparklines, so only the per protocol breakdown is excluded.
  const points = await overviewChart(
    'https://api.llama.fi/overview/fees/Base?excludeTotalDataChartBreakdown=true',
    'DefiLlama chain fees',
  )
  return { metrics: { chain_fees: { ...flowMetric(points), fetchedAt: nowIso() } } }
})

type LlamaProtocol = {
  name?: string
  slug?: string
  category?: string
  chains?: string[]
  chainTvls?: Record<string, number>
}

export const getProtocols = cached(
  'llama-protocols',
  REVALIDATE,
  async (): Promise<SourceResult & { basenamesSlug: string | null; rwaSlugs: string[] }> => {
    const label = 'DefiLlama protocols'
    const all = await getJson<LlamaProtocol[]>('https://api.llama.fi/protocols', label, {
      timeoutMs: 30000,
    })
    requireShape(Array.isArray(all) && all.length > 0, label, 'expected an array')

    const fetchedAt = nowIso()
    const withBase: ProtocolRow[] = []
    const rwa: ProtocolRow[] = []
    let basenamesSlug: string | null = null

    for (const protocol of all) {
      if (!protocol?.name || !protocol.slug) continue
      if (protocol.slug === 'basenames') basenamesSlug = protocol.slug
      const baseTvl = num(protocol.chainTvls?.Base)
      const row = {
        name: protocol.name,
        slug: protocol.slug,
        category: protocol.category ?? 'Other',
        baseTvl: baseTvl ?? 0,
      }
      // DefiLlama leaves centralized exchanges out of chain TVL, so they are left out here too.
      if (baseTvl !== null && baseTvl > 0 && protocol.category !== 'CEX') withBase.push(row)
      if (protocol.category === 'RWA' && protocol.chains?.includes('Base')) rwa.push(row)
    }

    withBase.sort((a, b) => b.baseTvl - a.baseTvl)
    rwa.sort((a, b) => b.baseTvl - a.baseTvl)
    const block = (rows: ProtocolRow[]): TableBlock<ProtocolRow> => ({
      rows,
      source: 'DefiLlama',
      sourceUrl: 'https://defillama.com/chain/base',
      fetchedAt,
      asOf: fetchedAt,
    })

    return {
      basenamesSlug,
      rwaSlugs: rwa.map((row) => row.slug),
      metrics: {
        rwa_tvl: {
          value: rwa.reduce((sum, row) => sum + row.baseTvl, 0),
          change24h: null,
          change7d: null,
          change30d: null,
          series: [],
          asOf: fetchedAt,
          fetchedAt,
        },
      },
      tables: { protocols: block(withBase.slice(0, 10)), rwa: block(rwa.slice(0, 5)) },
    }
  },
)

type ProtocolDetail = {
  chainTvls?: Record<string, { tvl?: { date: number | string; totalLiquidityUSD: number | string }[] }>
}

/** One protocol's Base TVL per complete UTC day, with gaps carried forward from the last known day. */
async function protocolBaseDays(slug: string): Promise<Map<number, number>> {
  const label = `DefiLlama ${slug} history`
  const detail = await getJson<ProtocolDetail>(
    `https://api.llama.fi/protocol/${encodeURIComponent(slug)}`,
    label,
    { timeoutMs: 30000 },
  )
  const history = detail?.chainTvls?.Base?.tvl
  requireShape(Array.isArray(history), label, 'chainTvls.Base.tvl')
  const points = completeDays(
    history.map((entry) => [Number(entry.date), num(entry.totalLiquidityUSD) ?? Number.NaN]),
  )
  const days = new Map<number, number>()
  const yesterday = startOfUtcDay() - DAY
  for (let i = 0; i < points.length; i++) {
    const [day, value] = points[i]
    const until = i + 1 < points.length ? points[i + 1][0] : yesterday + DAY
    for (let d = day; d < until; d += DAY) days.set(d, value)
  }
  return days
}

/** Daily RWA Base TVL from each protocol's history. Overrides the snapshot only rwa_tvl from getProtocols. */
export const getRwaHistory = cached('llama-rwa-history', REVALIDATE, async (): Promise<SourceResult> => {
  const protocols = await getProtocols()
  const live = protocols.metrics?.rwa_tvl
  const rwaSlugs = protocols.rwaSlugs
  requireShape(live?.value != null && rwaSlugs.length > 0, 'DefiLlama RWA history', 'RWA protocols on Base')

  const totals = new Map<number, number>()
  for (let i = 0; i < rwaSlugs.length; i += 4) {
    const batch = await Promise.all(rwaSlugs.slice(i, i + 4).map(protocolBaseDays))
    for (const days of batch) {
      for (const [day, value] of days) totals.set(day, (totals.get(day) ?? 0) + value)
    }
  }
  const points: Point[] = [...totals.entries()].sort((a, b) => a[0] - b[0])
  const fetchedAt = nowIso()
  return {
    metrics: {
      rwa_tvl: { ...levelMetric(points, { value: live.value, asOf: live.asOf ?? fetchedAt }), fetchedAt },
    },
  }
})

export const getBasenamesFees = cached('llama-basenames', REVALIDATE, async (): Promise<SourceResult> => {
  const { basenamesSlug } = await getProtocols()
  if (!basenamesSlug) return { hidden: ['basenames_fees'] }
  const label = 'DefiLlama Basenames fees'
  const data = await getJson<{ totalDataChart?: ChartPoint[] }>(
    `https://api.llama.fi/summary/fees/${encodeURIComponent(basenamesSlug)}`,
    label,
  )
  requireShape(Array.isArray(data?.totalDataChart), label, 'totalDataChart')
  const points = completeDays(toPoints(data.totalDataChart))
  return { metrics: { basenames_fees: { ...flowMetric(points), fetchedAt: nowIso() } } }
})

export const getMerchantCheckout = cached('llama-commerce', REVALIDATE, async (): Promise<SourceResult> => {
  const label = 'DefiLlama Coinbase Commerce'
  const data = await getJson<{ totalDataChart?: ChartPoint[]; totalDataChartBreakdown?: BreakdownPoint[] }>(
    'https://api.llama.fi/summary/fees/coinbase-commerce?dataType=dailyFees',
    label,
  )
  const breakdown = Array.isArray(data?.totalDataChartBreakdown) ? data.totalDataChartBreakdown : []
  let points = chainPoints(breakdown, 'Base')
  let scope = 'Estimated from fees'
  if (points.length === 0) {
    requireShape(Array.isArray(data?.totalDataChart), label, 'totalDataChart')
    points = toPoints(data.totalDataChart)
    scope = 'Estimated from fees, all chains'
  }
  const volume = completeDays(points.map(([t, fees]) => [t, fees * FEE_TO_VOLUME]))
  return { metrics: { merchant_volume: { ...flowMetric(volume), fetchedAt: nowIso(), scope } } }
})

export const getX402Volume = cached('llama-x402', REVALIDATE, async (): Promise<SourceResult> => {
  const label = 'DefiLlama x402'
  const data = await getJson<{ totalDataChartBreakdown?: BreakdownPoint[] }>(
    'https://api.llama.fi/summary/dexs/x402',
    label,
  )
  requireShape(Array.isArray(data?.totalDataChartBreakdown), label, 'totalDataChartBreakdown')
  const points = completeDays(chainPoints(data.totalDataChartBreakdown, 'Base'))
  requireShape(points.length > 0, label, 'no Base entries in totalDataChartBreakdown')
  return { metrics: { x402_volume: { ...flowMetric(points), fetchedAt: nowIso() } } }
})
