import 'server-only'
import type { TableBlock, TokenRow } from '../shared'
import { cached, type SourceResult } from './cache'
import { getJson, nowIso, num, requireShape } from './http'
import { pctChange } from './series'

const API = 'https://api.coingecko.com/api/v3'
const label = 'CoinGecko'

type Coin = {
  id: string
  symbol: string
  name: string
  current_price: number | null
  market_cap: number | null
  market_cap_change_24h: number | null
  price_change_percentage_24h: number | null
  last_updated: string | null
}

function headers(): Record<string, string> {
  const key = process.env.COINGECKO_API_KEY
  return key ? { 'x-cg-demo-api-key': key } : {}
}

async function markets(category: string) {
  const coins = await getJson<Coin[]>(
    `${API}/coins/markets?vs_currency=usd&category=${encodeURIComponent(category)}&order=market_cap_desc&per_page=250&page=1`,
    `${label} ${category}`,
    { headers: headers() },
  )
  requireShape(Array.isArray(coins) && coins.length > 0, label, `${category} markets array`)
  return coins
}

async function aiAgentMarkets() {
  try {
    return await markets('ai-agents')
  } catch {
    const categories = await getJson<{ category_id: string; name: string }[]>(
      `${API}/coins/categories/list`,
      `${label} categories`,
      { headers: headers() },
    )
    const match = Array.isArray(categories)
      ? categories.find((c) => /^ai[- ]agents?$/i.test(c.category_id) || /^ai agents?$/i.test(c.name))
      : undefined
    requireShape(match, label, 'AI Agents category id')
    return markets(match.category_id)
  }
}

/** Market cap sum with a 24h change from the coins that report one. */
function capSummary(coins: Coin[]) {
  let total = 0
  let current = 0
  let previous = 0
  for (const coin of coins) {
    const cap = num(coin.market_cap)
    if (cap === null || cap <= 0) continue
    total += cap
    const delta = num(coin.market_cap_change_24h)
    if (delta === null) continue
    current += cap
    previous += cap - delta
  }
  return { total, change24h: pctChange(current, previous) }
}

const toRow = (coin: Coin): TokenRow => ({
  id: coin.id,
  name: coin.name,
  symbol: coin.symbol.toUpperCase(),
  price: num(coin.current_price),
  change24h: num(coin.price_change_percentage_24h),
  marketCap: num(coin.market_cap),
})

export const getCoinGecko = cached('coingecko', 1800, async (): Promise<SourceResult> => {
  const base = await markets('base-ecosystem')
  const ai = await aiAgentMarkets()
  const baseIds = new Set(base.map((coin) => coin.id))
  const aiOnBase = ai.filter((coin) => baseIds.has(coin.id))

  const fetchedAt = nowIso()
  const asOf =
    base
      .map((coin) => coin.last_updated)
      .filter((value): value is string => Boolean(value))
      .sort()
      .at(-1) ?? fetchedAt

  const metric = (coins: Coin[]) => {
    const { total, change24h } = capSummary(coins)
    return { value: total, change24h, change7d: null, change30d: null, series: [], asOf, fetchedAt }
  }
  const block = (rows: TokenRow[]): TableBlock<TokenRow> => ({
    rows,
    source: 'CoinGecko',
    sourceUrl: 'https://www.coingecko.com/en/categories/base-ecosystem',
    fetchedAt,
    asOf,
  })

  const withChange = base.filter((coin) => num(coin.price_change_percentage_24h) !== null)
  const gainers = withChange
    .filter((coin) => (coin.price_change_percentage_24h ?? 0) > 0)
    .sort((a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0))
  const losers = withChange
    .filter((coin) => (coin.price_change_percentage_24h ?? 0) < 0)
    .sort((a, b) => (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0))

  return {
    metrics: {
      base_ecosystem_mcap: metric(base),
      ai_agent_mcap: metric(aiOnBase),
    },
    tables: {
      aiAgents: block(aiOnBase.slice(0, 5).map(toRow)),
      gainers: block(gainers.slice(0, 5).map(toRow)),
      losers: block(losers.slice(0, 5).map(toRow)),
    },
  }
})
