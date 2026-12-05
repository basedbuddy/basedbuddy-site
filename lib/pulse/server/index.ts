import 'server-only'
import { cache } from 'react'
import { METRICS, type Metric, type PulseData, type PulseTables, type SourceStatus } from '../shared'
import type { MetricData, SourceResult } from './cache'
import { getCoinGecko } from './coingecko'
import {
  getBasenamesFees,
  getChainFees,
  getDexVolume,
  getMerchantCheckout,
  getProtocols,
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

const emptyTables: PulseTables = {
  protocols: null,
  rwa: null,
  stocks: null,
  newestStocks: null,
  aiAgents: null,
  gainers: null,
  losers: null,
}

export const getPulse = cache(async (): Promise<PulseData> => {
  const includeAgentEconomy = agenteconomyEnabled()
  const runs = await Promise.all(sources(includeAgentEconomy).map(runSource))

  const data: Record<string, MetricData> = {}
  const hidden = new Set<string>()
  const tables: PulseTables = { ...emptyTables }
  for (const run of runs) {
    if (!run.result) continue
    Object.assign(data, run.result.metrics)
    Object.assign(tables, run.result.tables)
    run.result.hidden?.forEach((id) => hidden.add(id))
  }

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
    sources: runs.map((run) => run.status),
    generatedAt: new Date().toISOString(),
    agenteconomyEnabled: includeAgentEconomy,
  }
})
