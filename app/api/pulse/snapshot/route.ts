import { NextResponse, type NextRequest } from 'next/server'
import { getCoinGecko } from '@/lib/pulse/server/coingecko'
import { getBazaar } from '@/lib/pulse/server/misc'
import { getStockMarkets } from '@/lib/pulse/server/stocks'
import { TRACKED_METRICS, writeSnapshots } from '@/lib/pulse/snapshots'

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const maxDuration = 60

const noStore = { 'Cache-Control': 'no-store' }

function authorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  return Boolean(secret) && request.headers.get('authorization') === `Bearer ${secret}`
}

/** Daily cron: saves the end of day value for each tracked metric, overwriting today's row. */
export async function GET(request: NextRequest) {
  if (!authorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: noStore })
  }

  const results = await Promise.allSettled([getStockMarkets(), getBazaar(), getCoinGecko()])
  const values: Record<string, number> = {}
  const errors: string[] = []
  for (const result of results) {
    if (result.status === 'rejected') {
      errors.push(result.reason instanceof Error ? result.reason.message : 'Unknown error')
      continue
    }
    for (const id of TRACKED_METRICS) {
      const value = result.value.metrics?.[id]?.value
      if (value !== null && value !== undefined) values[id] = value
    }
  }

  try {
    const written = await writeSnapshots(values, 'overwrite')
    const missing = TRACKED_METRICS.filter((id) => !written.includes(id))
    return NextResponse.json({ written, missing, errors }, { status: 200, headers: noStore })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.error(`[pulse] snapshot cron: ${message}`)
    return NextResponse.json({ error: message, errors }, { status: 500, headers: noStore })
  }
}
