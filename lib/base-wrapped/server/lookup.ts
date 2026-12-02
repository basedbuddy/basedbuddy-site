import 'server-only'

import { createHash } from 'node:crypto'
import type { AdminClient } from '@/lib/base-iq/server/supabase'
import type { Period, WrappedResult } from '../shared'

const HOUR_MS = 3_600_000
const CURRENT_TTL_MS = 6 * HOUR_MS
const PAST_TTL_MS = 7 * 24 * HOUR_MS

export const LOOKUPS_PER_HOUR = 10
/** Alchemy compute units. */
export const DAILY_CREDIT_LIMIT = 800_000
export const CREDITS_PER_CALL = 120
/** Up to five pages, one first activity call and two token calls, rounded up to eight calls. */
export const ESTIMATED_LOOKUP_CREDITS = 8 * CREDITS_PER_CALL
/** Cached results from older versions had raw contracts in Top Apps, so they count as misses. */
export const CACHE_SCHEMA_VERSION = 2

export class WrappedError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
  }
}

const utcDay = () => new Date().toISOString().slice(0, 10)

function ttlFor(period: Period) {
  const currentYear = String(new Date().getUTCFullYear())
  return period === 'all' || period === currentYear ? CURRENT_TTL_MS : PAST_TTL_MS
}

export async function readCached(
  admin: AdminClient,
  wallet: string,
  period: Period,
  { freshOnly }: { freshOnly: boolean },
): Promise<WrappedResult | null> {
  const { data, error } = await admin
    .from('base_wrapped_cache')
    .select('result, computed_at')
    .eq('wallet', wallet)
    .eq('period', period)
    .maybeSingle()
  if (error) throw error
  if (!data) return null
  const result = data.result as WrappedResult | null
  if (result?.schemaVersion !== CACHE_SCHEMA_VERSION) return null
  const age = Date.now() - Date.parse(data.computed_at as string)
  if (freshOnly && !(age < ttlFor(period))) return null
  return result
}

export async function saveCached(admin: AdminClient, result: WrappedResult) {
  const { error } = await admin.from('base_wrapped_cache').upsert(
    {
      wallet: result.wallet,
      period: result.period,
      result: { ...result, schemaVersion: CACHE_SCHEMA_VERSION },
      computed_at: result.computedAt,
    },
    { onConflict: 'wallet,period' },
  )
  if (error) throw error
}

export function hashIp(ip: string) {
  return createHash('sha256').update(`${ip}base-wrapped`).digest('hex')
}

export function callerIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for')
  return (
    forwarded?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown'
  )
}

/** Throws a 429 when this caller already ran too many uncached lookups this hour. */
export async function enforceRateLimit(admin: AdminClient, ipHash: string) {
  const since = new Date(Date.now() - HOUR_MS).toISOString()
  const { count, error } = await admin
    .from('base_wrapped_lookups')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .gte('created_at', since)
  if (error) throw error
  if ((count ?? 0) >= LOOKUPS_PER_HOUR) {
    throw new WrappedError(429, 'rate_limited')
  }
  const { error: insertError } = await admin
    .from('base_wrapped_lookups')
    .insert({ ip_hash: ipHash })
  if (insertError) throw insertError
}

/** Throws a 503 when this lookup would push today's Alchemy compute unit budget over the limit. */
export async function enforceCreditBudget(
  admin: AdminClient,
  estimated = ESTIMATED_LOOKUP_CREDITS,
) {
  const { data, error } = await admin
    .from('base_wrapped_usage')
    .select('credits')
    .eq('day', utcDay())
    .maybeSingle()
  if (error) throw error
  if (((data?.credits as number | undefined) ?? 0) + estimated > DAILY_CREDIT_LIMIT) {
    throw new WrappedError(503, 'busy')
  }
}

export async function addCredits(admin: AdminClient, credits: number) {
  if (credits <= 0) return
  const { error } = await admin.rpc('base_wrapped_add_credits', {
    p_day: utcDay(),
    p_credits: credits,
  })
  if (error) console.error('[base-wrapped] credits', error.message)
}
