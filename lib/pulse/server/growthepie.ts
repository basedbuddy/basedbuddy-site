import 'server-only'
import { cached, type SourceResult } from './cache'
import { getJson, nowIso, num, requireShape } from './http'
import { completeDays, flowMetric, levelMetric, type Point } from './series'

const MAX_CALLS_PER_MINUTE = 10
const recentCalls: number[] = []

/** Keeps this server instance under growthepie's limit of 10 calls a minute. */
function takeCallSlot() {
  const now = Date.now()
  while (recentCalls.length > 0 && now - recentCalls[0] > 60_000) recentCalls.shift()
  if (recentCalls.length >= MAX_CALLS_PER_MINUTE) throw new Error('growthepie: local rate guard reached')
  recentCalls.push(now)
}

type GrowthepieMetric = {
  details?: { timeseries?: { daily?: { types?: string[]; data?: [number, number][] } } }
}

async function dailySeries(metric: 'txcount' | 'daa'): Promise<Point[]> {
  const label = `growthepie ${metric}`
  takeCallSlot()
  const data = await getJson<GrowthepieMetric>(
    `https://api.growthepie.com/v1/metrics/chains/base/${metric}.json`,
    label,
  )
  const daily = data?.details?.timeseries?.daily
  requireShape(Array.isArray(daily?.data) && daily.data.length > 0, label, 'details.timeseries.daily.data')
  const timeIndex = Math.max(0, daily.types?.indexOf('unix') ?? 0)
  const valueIndex = daily.types?.indexOf('value') ?? 1
  requireShape(valueIndex >= 0, label, 'value column')
  return completeDays(
    daily.data.map((row) => [Number(row[timeIndex]) / 1000, num(row[valueIndex]) ?? Number.NaN]),
  )
}

export const getGrowthepie = cached('growthepie', 1800, async (): Promise<SourceResult> => {
  const txs = await dailySeries('txcount')
  const daa = await dailySeries('daa')
  const fetchedAt = nowIso()
  return {
    metrics: {
      transactions: { ...flowMetric(txs), fetchedAt },
      active_addresses: { ...levelMetric(daa), fetchedAt },
    },
  }
})
