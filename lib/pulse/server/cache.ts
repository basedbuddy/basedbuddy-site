import 'server-only'
import { unstable_cache } from 'next/cache'
import type { Metric, PulseTables } from '../shared'

export type MetricData = Pick<
  Metric,
  'value' | 'values' | 'change24h' | 'change7d' | 'change30d' | 'series' | 'asOf' | 'fetchedAt' | 'history'
> & { scope?: string }

export type SourceResult = {
  metrics?: Record<string, MetricData>
  tables?: Partial<PulseTables>
  /** Metric ids this source decided not to show at all, for example a missing slug. */
  hidden?: string[]
}

/**
 * Wraps a fetcher in unstable_cache. Thrown errors are never cached, so a failed
 * source is retried on a later request instead of staying broken until revalidation.
 */
export function cached<T>(key: string, revalidate: number, fn: () => Promise<T>) {
  return unstable_cache(fn, ['pulse', key, 'v1'], { revalidate, tags: ['pulse', `pulse:${key}`] })
}
