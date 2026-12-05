import 'server-only'
import { cached, type SourceResult } from './cache'
import { getJson, nowIso, num, requireShape } from './http'
import { completeDays, flowMetric } from './series'

const snapshot = (value: number, fetchedAt: string, asOf: string = fetchedAt) => ({
  value,
  change24h: null,
  change7d: null,
  change30d: null,
  series: [],
  asOf,
  fetchedAt,
})

export const getBazaar = cached('x402-bazaar', 3600, async (): Promise<SourceResult> => {
  const label = 'Coinbase x402 Bazaar'
  const data = await getJson<{ items?: unknown[]; pagination?: { total?: number } }>(
    'https://api.cdp.coinbase.com/platform/v2/x402/discovery/resources',
    label,
  )
  const total = num(data?.pagination?.total)
  requireShape(total !== null && total >= 0, label, 'pagination.total')
  return { metrics: { x402_services: snapshot(total, nowIso()) } }
})

const BASENAMES_REGISTRAR = '0x03c4738Ee98aE44591e1A4A4F3CaB6641d95DD9a'

export const getBasenamesTotal = cached('alchemy-basenames', 3600, async (): Promise<SourceResult> => {
  const label = 'Alchemy Basenames'
  const key = process.env.ALCHEMY_API_KEY
  if (!key) throw new Error(`${label}: ALCHEMY_API_KEY is not set`)
  const data = await getJson<{ totalSupply?: string | number | null }>(
    `https://base-mainnet.g.alchemy.com/nft/v3/${key}/getContractMetadata?contractAddress=${BASENAMES_REGISTRAR}`,
    label,
  )
  const total = num(data?.totalSupply)
  requireShape(total !== null && total > 0, label, 'totalSupply missing or zero')
  return { metrics: { basenames_total: snapshot(total, nowIso()) } }
})

export const agenteconomyEnabled = () => process.env.PULSE_AGENTECONOMY_ENABLED === 'true'

export const getAgentEconomy = cached('agenteconomy', 3600, async (): Promise<SourceResult> => {
  const label = 'agenteconomy.to'
  const data = await getJson<{
    updatedAt?: string
    x402?: {
      daily?: { day: string; txs: number }[]
      chains?: { name: string; txs: number }[]
      chainsAsOf?: string
    }
  }>('https://agenteconomy.to/data.json', label)
  const daily = data?.x402?.daily
  const chains = data?.x402?.chains
  requireShape(Array.isArray(daily) && Array.isArray(chains), label, 'x402.daily and x402.chains')

  const fetchedAt = nowIso()
  const points = completeDays(
    daily.map((entry) => [Date.parse(`${entry.day}T00:00:00Z`) / 1000, num(entry.txs) ?? Number.NaN]),
  )
  const baseTotal = num(chains.find((chain) => chain.name === 'Base')?.txs)
  const metrics: SourceResult['metrics'] = {
    x402_payments_daily: { ...flowMetric(points), fetchedAt },
  }
  if (baseTotal !== null) {
    metrics.x402_base_payments_total = snapshot(
      baseTotal,
      fetchedAt,
      data.x402?.chainsAsOf ?? data.updatedAt ?? fetchedAt,
    )
  }
  return { metrics }
})
