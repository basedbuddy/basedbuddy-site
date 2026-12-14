import { NextResponse, type NextRequest } from 'next/server'
import { collectStockDetails } from '@/lib/pulse/server/stocks'
import { readSnapshots } from '@/lib/pulse/snapshots'

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const maxDuration = 60

const noStore = { 'Cache-Control': 'no-store' }
const TOP = 15
const MISMATCH = 0.25

function authorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET
  return Boolean(secret) && request.headers.get('authorization') === `Bearer ${secret}`
}

const round = (value: number | null, digits = 4) =>
  value === null ? null : Number(value.toFixed(digits))

/**
 * Temporary check of the Tokenized stocks total. Protected by CRON_SECRET, not linked from the UI,
 * and read only: it changes nothing in the total or in pulse_snapshots.
 */
export async function GET(request: NextRequest) {
  if (!authorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: noStore })
  }

  try {
    const details = await collectStockDetails()
    const priced = details.filter((detail) => detail.row.marketCap !== null)
    const sum = priced.reduce((total, detail) => total + (detail.row.marketCap ?? 0), 0)

    const top = [...priced]
      .sort((a, b) => (b.row.marketCap ?? 0) - (a.row.marketCap ?? 0))
      .slice(0, TOP)
      .map((detail) => {
        const { token, dexPrice, dexMarketCap, supply, price, row } = detail
        const computed = row.marketCap
        const diff =
          computed !== null && dexMarketCap ? Math.abs(computed - dexMarketCap) / dexMarketCap : null
        return {
          symbol: token.symbol,
          coinbaseTotalSupply: token.totalSupply,
          supplyUsed: round(supply, 4),
          navPrice: token.navPrice,
          dexPriceUsd: dexPrice,
          priceUsed: price,
          priceSource: token.navPrice !== null ? 'nav' : 'dexscreener',
          dexMarketCap,
          computedMarketCap: round(computed, 2),
          diffVsDexPct: diff === null ? null : round(diff * 100, 1),
          flagged: diff !== null && diff > MISMATCH,
        }
      })

    const body = {
      tokensListed: details.length,
      tokensPriced: priced.length,
      tokensExcluded: details.filter((detail) => detail.row.marketCap === null).map((detail) => detail.token.symbol),
      sum: round(sum, 2),
      sumOfTop: round(
        top.reduce((total, item) => total + (item.computedMarketCap ?? 0), 0),
        2,
      ),
      flaggedCount: top.filter((item) => item.flagged).length,
      top,
    }
    console.log('[pulse] debug stocks', JSON.stringify(body))

    let snapshots: unknown
    try {
      snapshots = await readSnapshots(['stock_mcap'], 400)
    } catch (error) {
      snapshots = { error: error instanceof Error ? error.message : 'Unknown error' }
    }

    return NextResponse.json({ ...body, stockMcapSnapshots: snapshots }, { status: 200, headers: noStore })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500, headers: noStore })
  }
}
