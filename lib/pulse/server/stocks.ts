import 'server-only'
import type { NewStockRow, StockRow } from '../shared'
import { cached, type SourceResult } from './cache'
import { getJson, nowIso, num, requireShape } from './http'
import { DAY, pctChange, startOfUtcDay } from './series'

type StockToken = {
  address: string
  symbol: string
  name: string
  totalSupply: number | null
  navPrice: number | null
  firstMintDate: string | null
}

type CoinbaseToken = {
  contract_address?: string
  symbol?: string
  name?: string
  total_supply?: number | string
  nav_price?: number | string | null
  first_mint_date?: string | null
}

const MAX_PAGES = 20

export const getStockList = cached(
  'coinbase-stocks',
  1800,
  async (): Promise<{ tokens: StockToken[]; fetchedAt: string }> => {
    const label = 'Coinbase tokenized stocks'
    const tokens: StockToken[] = []
    let pageToken = ''
    for (let page = 0; page < MAX_PAGES; page++) {
      const query = pageToken ? `?page_token=${encodeURIComponent(pageToken)}` : ''
      const data = await getJson<{ tokens?: CoinbaseToken[]; next_page_token?: string }>(
        `https://api.coinbase.com/v1/tokenized-stocks${query}`,
        label,
      )
      requireShape(Array.isArray(data?.tokens), label, 'tokens array')
      for (const token of data.tokens) {
        if (!token.contract_address || !token.symbol) continue
        tokens.push({
          address: token.contract_address.toLowerCase(),
          symbol: token.symbol,
          name: token.name ?? token.symbol,
          totalSupply: num(token.total_supply),
          navPrice: num(token.nav_price),
          firstMintDate: token.first_mint_date ?? null,
        })
      }
      pageToken = data.next_page_token ?? ''
      if (!pageToken) break
    }
    requireShape(tokens.length > 0, label, 'no tokens')
    return { tokens, fetchedAt: nowIso() }
  },
)

export async function getStockListing(): Promise<SourceResult> {
  const { tokens, fetchedAt } = await getStockList()
  const today = startOfUtcDay()
  const mintTimes = tokens.map((token) => (token.firstMintDate ? Date.parse(token.firstMintDate) / 1000 : 0))
  const countAt = (seconds: number) => mintTimes.filter((t) => t <= seconds).length
  const nowSeconds = Date.now() / 1000
  const count = tokens.length

  const newest: NewStockRow[] = tokens
    .filter((token) => token.firstMintDate)
    .sort((a, b) => Date.parse(b.firstMintDate!) - Date.parse(a.firstMintDate!))
    .slice(0, 5)
    .map((token) => ({
      address: token.address,
      symbol: token.symbol,
      name: token.name,
      firstMintDate: token.firstMintDate!,
    }))

  return {
    metrics: {
      stock_tokens: {
        value: count,
        change24h: pctChange(count, countAt(nowSeconds - DAY)),
        change7d: pctChange(count, countAt(nowSeconds - 7 * DAY)),
        change30d: pctChange(count, countAt(nowSeconds - 30 * DAY)),
        series: Array.from({ length: 90 }, (_, i) => countAt(today - (89 - i) * DAY + DAY - 1)),
        asOf: fetchedAt,
        fetchedAt,
      },
    },
    tables: {
      newestStocks: {
        rows: newest,
        source: 'Coinbase',
        sourceUrl: 'https://www.coinbase.com',
        fetchedAt,
        asOf: fetchedAt,
      },
    },
  }
}

type DexPair = {
  chainId?: string
  pairAddress?: string
  baseToken?: { address?: string }
  priceUsd?: string
  priceChange?: { h24?: number }
  volume?: { h24?: number }
  liquidity?: { usd?: number }
  marketCap?: number
}

const PAIRS_PER_RESPONSE = 30
const ADDRESSES_PER_REQUEST = 30

/** DexScreener returns at most 30 pairs, so a full response is split until every pair fits. */
async function pairsFor(addresses: string[]): Promise<DexPair[]> {
  const label = 'DexScreener'
  const data = await getJson<{ pairs?: DexPair[] | null }>(
    `https://api.dexscreener.com/latest/dex/tokens/${addresses.join(',')}`,
    label,
  )
  requireShape(data && 'pairs' in data, label, 'pairs field')
  const pairs = data.pairs ?? []
  if (pairs.length >= PAIRS_PER_RESPONSE && addresses.length > 1) {
    const middle = Math.ceil(addresses.length / 2)
    const [left, right] = await Promise.all([
      pairsFor(addresses.slice(0, middle)),
      pairsFor(addresses.slice(middle)),
    ])
    return [...left, ...right]
  }
  return pairs
}

async function inBatches<T, R>(items: T[], size: number, concurrency: number, run: (batch: T[]) => Promise<R[]>) {
  const batches: T[][] = []
  for (let i = 0; i < items.length; i += size) batches.push(items.slice(i, i + size))
  const results: R[] = []
  for (let i = 0; i < batches.length; i += concurrency) {
    const chunk = await Promise.all(batches.slice(i, i + concurrency).map(run))
    chunk.forEach((part) => results.push(...part))
  }
  return results
}

/** Fixes a total supply that is off by a power of ten compared with DexScreener's market cap. */
function checkedSupply(supply: number | null, dexPrice: number | null, dexMarketCap: number | null) {
  if (!supply || !dexPrice || !dexMarketCap) return supply
  const ratio = Math.log10((supply * dexPrice) / dexMarketCap)
  const power = Math.round(ratio)
  if (power !== 0 && Math.abs(ratio - power) < 0.15) return supply / 10 ** power
  return supply
}

export type StockDetail = {
  token: StockToken
  dexPrice: number | null
  dexMarketCap: number | null
  /** Supply after the power of ten check, the one used for the total. */
  supply: number | null
  price: number | null
  row: StockRow
}

/** One entry per Coinbase token with the inputs behind its market cap. Not cached. */
export async function collectStockDetails(): Promise<StockDetail[]> {
  const { tokens } = await getStockList()
  const pairs = await inBatches(
    tokens.map((token) => token.address),
    ADDRESSES_PER_REQUEST,
    4,
    pairsFor,
  )

  const byToken = new Map<string, DexPair[]>()
  const seen = new Set<string>()
  for (const pair of pairs) {
    if (pair.chainId !== 'base') continue
    const key = pair.pairAddress ?? JSON.stringify(pair)
    if (seen.has(key)) continue
    seen.add(key)
    const address = pair.baseToken?.address?.toLowerCase()
    if (!address) continue
    const list = byToken.get(address) ?? []
    list.push(pair)
    byToken.set(address, list)
  }

  return tokens.map((token) => {
    const tokenPairs = byToken.get(token.address) ?? []
    const top = tokenPairs.reduce<DexPair | null>(
      (best, pair) => ((pair.liquidity?.usd ?? 0) > (best?.liquidity?.usd ?? -1) ? pair : best),
      null,
    )
    const dexPrice = num(top?.priceUsd)
    const dexMarketCap = num(top?.marketCap)
    const price = token.navPrice ?? dexPrice
    const supply = checkedSupply(token.totalSupply, dexPrice, dexMarketCap)
    const row: StockRow = {
      address: token.address,
      symbol: token.symbol,
      name: token.name,
      price,
      change24h: num(top?.priceChange?.h24),
      volume24h: tokenPairs.reduce((sum, pair) => sum + (num(pair.volume?.h24) ?? 0), 0),
      liquidity: tokenPairs.reduce((sum, pair) => sum + (num(pair.liquidity?.usd) ?? 0), 0),
      marketCap: supply !== null && price !== null ? supply * price : null,
    }
    return { token, dexPrice, dexMarketCap, supply, price, row }
  })
}

export const getStockMarkets = cached('dexscreener-stocks', 300, async (): Promise<SourceResult> => {
  const rows = (await collectStockDetails()).map((detail) => detail.row)

  const priced = rows.filter((row) => row.marketCap !== null)
  if (priced.length === 0) throw new Error('DexScreener: no Base prices for any stock token')

  const fetchedAt = nowIso()
  const scalar = (value: number) => ({
    value,
    change24h: null,
    change7d: null,
    change30d: null,
    series: [],
    asOf: fetchedAt,
    fetchedAt,
  })

  return {
    metrics: {
      stock_mcap: scalar(priced.reduce((sum, row) => sum + (row.marketCap ?? 0), 0)),
      stock_volume: scalar(rows.reduce((sum, row) => sum + row.volume24h, 0)),
    },
    tables: {
      stocks: {
        rows: [...rows].sort((a, b) => b.volume24h - a.volume24h).slice(0, 10),
        source: 'DexScreener',
        sourceUrl: 'https://dexscreener.com/base',
        fetchedAt,
        asOf: fetchedAt,
      },
    },
  }
})
