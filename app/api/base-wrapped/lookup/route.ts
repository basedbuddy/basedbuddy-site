import { NextResponse, type NextRequest } from 'next/server'
import {
  createAdminClient,
  isBaseIqConfigured,
  jsonError,
} from '@/lib/base-iq/server/supabase'
import {
  fetchFirstActivity,
  fetchSentTransactions,
  isBlockscoutConfigured,
} from '@/lib/base-wrapped/server/blockscout'
import {
  WrappedError,
  addCredits,
  callerIp,
  enforceCreditBudget,
  enforceRateLimit,
  hashIp,
  readCached,
  saveCached,
} from '@/lib/base-wrapped/server/lookup'
import {
  computeStats,
  formatWalletAge,
  periodRange,
} from '@/lib/base-wrapped/server/stats'
import {
  ERROR_MESSAGES,
  isPeriod,
  isWallet,
  type NoActivityResult,
  type WrappedResult,
} from '@/lib/base-wrapped/shared'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

const noStore = { 'Cache-Control': 'no-store' }

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const rawWallet = params.get('wallet')?.trim()
  const period = params.get('period') ?? ''

  if (!isWallet(rawWallet) || !isPeriod(period)) {
    return jsonError(400, ERROR_MESSAGES.invalid)
  }
  const wallet = rawWallet.toLowerCase()

  if (!isBaseIqConfigured() || !isBlockscoutConfigured()) {
    console.error('[base-wrapped] lookup is missing Supabase or Blockscout configuration')
    return jsonError(503, ERROR_MESSAGES.busy)
  }

  try {
    const admin = createAdminClient()

    const cached = await readCached(admin, wallet, period, { freshOnly: true })
    if (cached) return NextResponse.json(cached, { headers: noStore })

    await enforceRateLimit(admin, hashIp(callerIp(request)))
    await enforceCreditBudget(admin)

    const trackCall = () => addCredits(admin)
    const { start } = periodRange(period)
    const [{ transactions, truncated }, firstActivity] = await Promise.all([
      fetchSentTransactions(wallet, start, trackCall),
      fetchFirstActivity(wallet, trackCall),
    ])

    const stats = computeStats(wallet, period, transactions)
    if (stats.totalTxs === 0) {
      const empty: NoActivityResult = { wallet, period, noActivity: true }
      return NextResponse.json(empty, { headers: noStore })
    }

    const result: WrappedResult = {
      wallet,
      period,
      ...stats,
      walletAge: formatWalletAge(firstActivity),
      truncated,
      computedAt: new Date().toISOString(),
    }
    await saveCached(admin, result)
    return NextResponse.json(result, { headers: noStore })
  } catch (error) {
    if (error instanceof WrappedError) {
      return jsonError(
        error.status,
        error.status === 429 ? ERROR_MESSAGES.rateLimited : ERROR_MESSAGES.busy,
      )
    }
    console.error('[base-wrapped] lookup', error)
    return jsonError(500, ERROR_MESSAGES.generic)
  }
}
