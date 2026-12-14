export const SITE_URL = 'https://basedbuddy.dev'
export const PULSE_PATH = '/offchain/base-pulse'
export const CARD_LIMIT = 6

export type Range = '24h' | '7d' | '30d'
export const RANGES: Range[] = ['24h', '7d', '30d']
export const RANGE_DAYS: Record<Range, number> = { '24h': 1, '7d': 7, '30d': 30 }
/** Sparkline length in daily points for each range. */
export const SPARK_DAYS: Record<Range, number> = { '24h': 7, '7d': 30, '30d': 90 }

export type SectionId = 'chain' | 'rwa' | 'stocks' | 'payments' | 'agents' | 'identity' | 'protocols'

export const SECTIONS: { id: SectionId; title: string }[] = [
  { id: 'chain', title: 'Chain health' },
  { id: 'rwa', title: 'RWA' },
  { id: 'stocks', title: 'Tokenized stocks' },
  { id: 'payments', title: 'Payments' },
  { id: 'agents', title: 'x402 and agents' },
  { id: 'identity', title: 'Identity' },
  { id: 'protocols', title: 'Protocols' },
]

export type Unit = 'usd' | 'usd_signed' | 'count'

/**
 * level: a point in time value, change compares it to the value N days earlier.
 * flow: a sum over the range, change compares it to the previous window of the same length.
 * daily: a single day total that cannot be summed over a range.
 */
export type Kind = 'level' | 'flow' | 'daily'

export type MetricStatus = 'ok' | 'unavailable'

export type Metric = {
  id: string
  section: SectionId
  label: string
  value: number | null
  /** Range specific values for flows. Falls back to value when missing. */
  values?: Partial<Record<Range, number | null>>
  unit: Unit
  kind: Kind
  change24h: number | null
  change7d: number | null
  change30d: number | null
  series: number[]
  asOf: string | null
  fetchedAt: string | null
  source: string
  sourceUrl: string
  note: string
  scope?: string
  /** Set for tiles whose history comes from saved daily snapshots. `since` is the first saved UTC day. */
  history?: {
    since: string | null
    /** The sparkline is hidden for any range that has no comparable snapshot to compare against. */
    strict?: boolean
  }
  status: MetricStatus
}

export type MetricDef = Pick<
  Metric,
  'id' | 'section' | 'label' | 'unit' | 'kind' | 'source' | 'sourceUrl' | 'note' | 'scope'
> & {
  /** Hide the tile entirely instead of showing it as unavailable. */
  hideWhenUnavailable?: boolean
  agenteconomy?: boolean
}

const LLAMA = { source: 'DefiLlama', sourceUrl: 'https://defillama.com/chain/base' }
const GROWTHEPIE = { source: 'growthepie', sourceUrl: 'https://www.growthepie.com' }
const DEXSCREENER = { source: 'DexScreener', sourceUrl: 'https://dexscreener.com/base' }
const COINGECKO = { source: 'CoinGecko', sourceUrl: 'https://www.coingecko.com' }

const llamaNote = 'Figures follow DefiLlama methodology for Base.'
const snapshotNote =
  'History for this tile is saved daily by Base Pulse, so changes and the sparkline fill in as days are recorded.'
const x402Note =
  'x402 counts onchain USDC settlements by facilitators. It can include bot activity, self dealing and wash trading, and many payments are tiny. Treat it as protocol activity, not audited commerce. One Visa and Artemis analysis found roughly 4,000 wallets drive about 90% of adjusted x402 spending.'
const stocksNote =
  'Tokenized stocks are certificates of economic exposure issued by Coinbase Onchain SPV, not shares. Prices and volume come from Base DEX pools.'

export const METRICS: MetricDef[] = [
  {
    id: 'tvl',
    section: 'chain',
    label: 'TVL',
    unit: 'usd',
    kind: 'level',
    ...LLAMA,
    note: `${llamaNote} Uses the last complete UTC day.`,
  },
  {
    id: 'stablecoin_supply',
    section: 'chain',
    label: 'Stablecoin supply',
    unit: 'usd',
    kind: 'level',
    source: 'DefiLlama',
    sourceUrl: 'https://defillama.com/stablecoins/Base',
    note: `${llamaNote} USD pegged stablecoins only. Change compares the live supply to the daily snapshot from that many days earlier.`,
  },
  {
    id: 'dex_volume',
    section: 'chain',
    label: 'DEX volume',
    unit: 'usd',
    kind: 'flow',
    source: 'DefiLlama',
    sourceUrl: 'https://defillama.com/dexs/chain/base',
    note: `${llamaNote} Sum of complete UTC days in the selected range.`,
  },
  {
    id: 'chain_fees',
    section: 'chain',
    label: 'Chain fees',
    unit: 'usd',
    kind: 'flow',
    source: 'DefiLlama',
    sourceUrl: 'https://defillama.com/fees/chain/base',
    note: `${llamaNote} Fees paid by users of apps on Base, summed over complete UTC days.`,
  },
  {
    id: 'transactions',
    section: 'chain',
    label: 'Transactions',
    unit: 'count',
    kind: 'flow',
    ...GROWTHEPIE,
    note: 'Transactions on Base from growthepie, summed over complete UTC days.',
  },
  {
    id: 'active_addresses',
    section: 'chain',
    label: 'Active addresses',
    unit: 'count',
    kind: 'level',
    ...GROWTHEPIE,
    note: 'Daily active addresses on Base from growthepie for the last complete UTC day. Change compares it to the same figure that many days earlier.',
  },
  {
    id: 'rwa_tvl',
    section: 'rwa',
    label: 'RWA protocols TVL on Base',
    unit: 'usd',
    kind: 'level',
    ...LLAMA,
    note: `${llamaNote} Sum of Base TVL for protocols DefiLlama lists in the RWA category. History adds up each protocol's daily Base TVL, and change compares the live total with that sum from that many days earlier.`,
  },
  {
    id: 'stock_tokens',
    section: 'stocks',
    label: 'Stock tokens listed',
    unit: 'count',
    kind: 'level',
    source: 'Coinbase',
    sourceUrl: 'https://www.coinbase.com',
    note: `${stocksNote} Count comes from the Coinbase tokenized stocks list, and change uses each token's first mint date.`,
  },
  {
    id: 'stock_mcap',
    section: 'stocks',
    label: 'Total market cap',
    unit: 'usd',
    kind: 'level',
    ...DEXSCREENER,
    note: `Total supply value of Coinbase tokenized stocks, priced by NAV or the top Base pair on DexScreener. Tokens with no price are excluded. Supply is each token's total supply from Coinbase, not only what trades on Base DEX pools. These are certificates of economic exposure issued by Coinbase Onchain SPV, not shares. ${snapshotNote}`,
  },
  {
    id: 'stock_volume',
    section: 'stocks',
    label: 'Total 24h volume',
    unit: 'usd',
    kind: 'daily',
    ...DEXSCREENER,
    note: `${stocksNote} DexScreener only reports a rolling 24h figure, so every range shows that figure and compares it with the saved figure from that many days earlier. ${snapshotNote}`,
  },
  {
    id: 'stablecoin_net_change',
    section: 'payments',
    label: 'Net stablecoin supply change',
    unit: 'usd_signed',
    kind: 'level',
    source: 'DefiLlama',
    sourceUrl: 'https://defillama.com/stablecoins/Base',
    note: `${llamaNote} Live stablecoin supply minus the daily snapshot from the start of the selected range.`,
  },
  {
    id: 'merchant_volume',
    section: 'payments',
    label: 'Merchant checkout volume',
    unit: 'usd',
    kind: 'flow',
    source: 'DefiLlama',
    sourceUrl: 'https://defillama.com/protocol/coinbase-commerce',
    scope: 'Estimated from fees',
    note: 'Estimated from fees collected by Coinbase Commerce contracts, assuming about a 1% fee. Real volume may differ.',
  },
  {
    id: 'x402_volume',
    section: 'agents',
    label: 'x402 volume on Base',
    unit: 'usd',
    kind: 'flow',
    source: 'DefiLlama',
    sourceUrl: 'https://defillama.com/protocol/x402',
    note: `${x402Note} DefiLlama data can lag by several days, so check the as of date.`,
  },
  {
    id: 'x402_services',
    section: 'agents',
    label: 'x402 services listed',
    unit: 'count',
    kind: 'level',
    source: 'Coinbase x402 Bazaar',
    sourceUrl: 'https://docs.cdp.coinbase.com/x402/bazaar',
    scope: 'All networks',
    note: 'Resources listed in the Coinbase x402 Bazaar discovery index across every network it supports. A listing is not proof of use. History for this tile is saved daily by Base Pulse, so changes and the sparkline fill in as days are recorded.',
  },
  {
    id: 'ai_agent_mcap',
    section: 'agents',
    label: 'AI agent tokens on Base market cap',
    unit: 'usd',
    kind: 'level',
    ...COINGECKO,
    note: `Tokens in both CoinGecko's AI Agents and Base Ecosystem categories, from the top 250 of each by market cap. The 24h change comes from CoinGecko. ${snapshotNote}`,
  },
  {
    id: 'base_ecosystem_mcap',
    section: 'agents',
    label: 'Base ecosystem tokens market cap',
    unit: 'usd',
    kind: 'level',
    ...COINGECKO,
    note: `Sum of the top 250 tokens by market cap in CoinGecko's Base Ecosystem category. Multichain tokens such as USDC count at their full market cap. The 24h change comes from CoinGecko. ${snapshotNote}`,
  },
  {
    id: 'x402_payments_daily',
    section: 'agents',
    label: 'x402 payments per day',
    unit: 'count',
    kind: 'flow',
    source: 'agenteconomy.to',
    sourceUrl: 'https://agenteconomy.to',
    scope: 'All chains',
    note: `${x402Note} Daily payment counts across all chains from agenteconomy.to.`,
    agenteconomy: true,
  },
  {
    id: 'x402_base_payments_total',
    section: 'agents',
    label: 'x402 payments on Base, all time',
    unit: 'count',
    kind: 'level',
    source: 'agenteconomy.to',
    sourceUrl: 'https://agenteconomy.to',
    note: `${x402Note} Cumulative payment count on Base from agenteconomy.to.`,
    agenteconomy: true,
  },
  {
    id: 'basenames_fees',
    section: 'identity',
    label: 'Basenames fees',
    unit: 'usd',
    kind: 'flow',
    source: 'DefiLlama',
    sourceUrl: 'https://defillama.com/protocol/basenames',
    note: `${llamaNote} Fees paid to register and renew Basenames.`,
  },
  {
    id: 'basenames_total',
    section: 'identity',
    label: 'Basenames total names',
    unit: 'count',
    kind: 'level',
    source: 'Alchemy',
    sourceUrl: 'https://www.alchemy.com',
    note: 'Total supply of the Basenames registrar contract from the Alchemy NFT API.',
    hideWhenUnavailable: true,
  },
]

export const DEFAULT_SELECTION = [
  'tvl',
  'dex_volume',
  'active_addresses',
  'stock_volume',
  'x402_volume',
  'stablecoin_supply',
]

const metricOrder = new Map(METRICS.map((metric, index) => [metric.id, index]))

export function sortByCatalog(ids: string[]) {
  return [...new Set(ids)]
    .filter((id) => metricOrder.has(id))
    .sort((a, b) => (metricOrder.get(a) ?? 0) - (metricOrder.get(b) ?? 0))
}

export function isRange(value: unknown): value is Range {
  return typeof value === 'string' && (RANGES as string[]).includes(value)
}

export function parseView(params: { m?: string | string[] | null; r?: string | string[] | null }) {
  const m = Array.isArray(params.m) ? params.m[0] : params.m
  const r = Array.isArray(params.r) ? params.r[0] : params.r
  const selection =
    m === undefined || m === null ? DEFAULT_SELECTION : sortByCatalog(m.split(',').filter(Boolean))
  return { selection, range: isRange(r) ? r : ('24h' as Range) }
}

export function viewQuery(selection: string[], range: Range) {
  return `m=${sortByCatalog(selection).map(encodeURIComponent).join(',')}&r=${range}`
}

/** Version of a data build: its generatedAt as epoch milliseconds. The same build always gives the same value. */
export function dataVersion(generatedAt: string) {
  const time = Date.parse(generatedAt)
  return Number.isFinite(time) ? String(time) : null
}

/** Accepts a `v` query value only when it looks like a version, so nothing else reaches a URL. */
export function parseVersion(value: string | string[] | null | undefined) {
  const v = Array.isArray(value) ? value[0] : value
  return v && /^\d{1,16}$/.test(v) ? v : null
}

const versionSuffix = (version: string | null | undefined) => (version ? `&v=${version}` : '')

/** `version` comes from dataVersion, so a new data build gets a new URL and no stale link or card is reused. */
export const shareUrl = (selection: string[], range: Range, version?: string | null) =>
  `${SITE_URL}${PULSE_PATH}/share?${viewQuery(selection, range)}${versionSuffix(version)}`

export const cardPath = (selection: string[], range: Range, version?: string | null) =>
  `/api/pulse/card?${viewQuery(selection, range)}${versionSuffix(version)}`

/** Ends with a blank line so the link X appends from the url parameter sits on its own line. */
export const TWEET_TEXT = [
  'Live Base stats from Base Pulse 🟦',
  'Which number are you watching most?',
  '',
  '#Base #BasedBuddy',
  '',
  '',
].join('\n')

export function tweetUrl(selection: string[], range: Range, version?: string | null) {
  const text = encodeURIComponent(TWEET_TEXT)
  const url = encodeURIComponent(shareUrl(selection, range, version))
  return `https://twitter.com/intent/tweet?text=${text}&url=${url}`
}

export function metricValue(metric: Metric, range: Range) {
  if (metric.values && range in metric.values) return metric.values[range] ?? null
  return metric.value
}

export function metricChange(metric: Metric, range: Range) {
  if (range === '24h') return metric.change24h
  if (range === '7d') return metric.change7d
  return metric.change30d
}

/** Sparkline points for a range. A strict history tile with no change for the range has none to show. */
export function sparkValues(metric: Metric, range: Range) {
  if (metric.history?.strict && metricChange(metric, range) === null) return []
  return metric.series.slice(-SPARK_DAYS[range])
}

export function windowLabel(metric: Metric, range: Range) {
  if (metric.kind === 'flow') return range === '24h' ? 'Last day' : `Last ${range}`
  if (metric.kind === 'daily') return 'Last 24h'
  return 'Latest'
}

export function changeLabel(metric: Metric, range: Range) {
  if (metric.kind === 'flow') return range === '24h' ? 'vs prior day' : `vs prior ${range}`
  return `vs ${range} ago`
}

/** Metrics a share card shows: selected, available, in section order, at most six. */
export function cardMetrics(metrics: Metric[], selection: string[], range: Range) {
  const chosen = new Set(selection)
  return metrics
    .filter((metric) => chosen.has(metric.id))
    .filter((metric) => metric.status === 'ok' && metricValue(metric, range) !== null)
    .slice(0, CARD_LIMIT)
}

/* Formatting */

const compactSteps: [number, string][] = [
  [1e12, 'T'],
  [1e9, 'B'],
  [1e6, 'M'],
  [1e3, 'K'],
]

function compact(n: number) {
  const abs = Math.abs(n)
  for (const [size, suffix] of compactSteps) {
    if (abs >= size) {
      const scaled = abs / size
      const digits = scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2
      return `${scaled.toFixed(digits)}${suffix}`
    }
  }
  return abs >= 100 ? abs.toFixed(0) : abs.toFixed(abs >= 1 ? 2 : 4)
}

export function formatValue(value: number | null, unit: Unit) {
  if (value === null || !Number.isFinite(value)) return 'n/a'
  if (unit === 'count') return Math.abs(value) < 1000 ? Math.round(value).toLocaleString('en-US') : compact(value)
  if (unit === 'usd_signed') return `${value >= 0 ? '+' : '-'}$${compact(value)}`
  return `${value < 0 ? '-' : ''}$${compact(value)}`
}

export function formatPrice(value: number | null) {
  if (value === null || !Number.isFinite(value)) return 'n/a'
  if (value >= 1000) return `$${compact(value)}`
  if (value >= 1) return `$${value.toFixed(2)}`
  if (value >= 0.01) return `$${value.toFixed(4)}`
  return `$${value.toPrecision(3)}`
}

export function formatPercent(value: number | null) {
  if (value === null || !Number.isFinite(value)) return 'n/a'
  const abs = Math.abs(value)
  const digits = abs >= 100 ? 0 : abs >= 10 ? 1 : 2
  const sign = value > 0 ? '+' : value < 0 ? '-' : ''
  return `${sign}${abs.toFixed(digits)}%`
}

export type Direction = 'up' | 'down' | 'flat' | 'none'

export function direction(change: number | null): Direction {
  if (change === null || !Number.isFinite(change)) return 'none'
  if (change > 0) return 'up'
  if (change < 0) return 'down'
  return 'flat'
}

export function formatDay(iso: string | null) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/** The "data as of" day a tile shows: set only when the data is from an earlier UTC day than the fetch. */
export function dataAsOfDay(metric: Pick<Metric, 'asOf' | 'fetchedAt'>) {
  return metric.asOf && metric.fetchedAt && metric.asOf.slice(0, 10) !== metric.fetchedAt.slice(0, 10)
    ? formatDay(metric.asOf)
    : null
}

export function relativeTime(iso: string | null, now: number) {
  if (!iso) return 'time unknown'
  const minutes = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000))
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

/* Tables */

export type TableBlock<T> = {
  rows: T[]
  source: string
  sourceUrl: string
  fetchedAt: string
  asOf: string | null
}

export type ProtocolRow = { name: string; slug: string; category: string; baseTvl: number }
export type StockRow = {
  address: string
  symbol: string
  name: string
  price: number | null
  change24h: number | null
  volume24h: number
  liquidity: number
  marketCap: number | null
}
export type NewStockRow = { address: string; symbol: string; name: string; firstMintDate: string }
export type TokenRow = {
  id: string
  name: string
  symbol: string
  price: number | null
  change24h: number | null
  marketCap: number | null
}

export type PulseTables = {
  protocols: TableBlock<ProtocolRow> | null
  rwa: TableBlock<ProtocolRow> | null
  stocks: TableBlock<StockRow> | null
  newestStocks: TableBlock<NewStockRow> | null
  aiAgents: TableBlock<TokenRow> | null
  gainers: TableBlock<TokenRow> | null
  losers: TableBlock<TokenRow> | null
}

export type SourceStatus = {
  name: string
  status: 'ok' | 'failed'
  error: string | null
}

export type PulseData = {
  metrics: Metric[]
  tables: PulseTables
  sources: SourceStatus[]
  generatedAt: string
  agenteconomyEnabled: boolean
}

export const CREDITS = [
  { label: 'DefiLlama', href: 'https://defillama.com' },
  { label: 'Source: growthepie, https://www.growthepie.com', href: 'https://www.growthepie.com' },
  { label: 'DexScreener', href: 'https://dexscreener.com' },
  { label: 'Data provided by CoinGecko', href: 'https://www.coingecko.com' },
  { label: 'Coinbase', href: 'https://www.coinbase.com' },
]

export const AGENTECONOMY_CREDIT = { label: 'Source: agenteconomy.to', href: 'https://agenteconomy.to' }

export const DISCLAIMER =
  'Data comes from third party sources and can be delayed or incomplete. Numbers are shown as reported, up or down. Not financial advice.'
