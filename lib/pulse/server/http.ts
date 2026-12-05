import 'server-only'

export const PULSE_USER_AGENT = 'BasedBuddyPulse/1.0 (+https://basedbuddy.dev)'

/**
 * Fetches JSON for a source. Responses are never put in the Next data cache because
 * several payloads are over its 2 MB limit; each fetcher caches its own small result instead.
 * `label` is used in error messages so URLs that contain keys are never logged.
 */
export async function getJson<T = unknown>(
  url: string,
  label: string,
  options: { headers?: Record<string, string>; timeoutMs?: number } = {},
): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, {
      headers: { accept: 'application/json', 'user-agent': PULSE_USER_AGENT, ...options.headers },
      cache: 'no-store',
      signal: AbortSignal.timeout(options.timeoutMs ?? 20000),
    })
  } catch (error) {
    const reason = error instanceof Error && error.name === 'TimeoutError' ? 'timed out' : 'network error'
    throw new Error(`${label}: ${reason}`)
  }
  if (!response.ok) throw new Error(`${label}: HTTP ${response.status}`)
  try {
    return (await response.json()) as T
  } catch {
    throw new Error(`${label}: response was not JSON`)
  }
}

export function num(value: unknown): number | null {
  const n = typeof value === 'string' ? Number(value) : value
  return typeof n === 'number' && Number.isFinite(n) ? n : null
}

export function requireShape(condition: unknown, label: string, what: string): asserts condition {
  if (!condition) throw new Error(`${label}: unexpected response shape (${what})`)
}

export const nowIso = () => new Date().toISOString()
