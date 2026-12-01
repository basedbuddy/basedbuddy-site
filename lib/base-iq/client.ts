'use client'

import { createBrowserClient } from '@supabase/ssr'
import { useEffect, useState } from 'react'
import { msUntilCentralMidnight } from './rules'

let browserClient: ReturnType<typeof createBrowserClient> | null = null

function getBrowserClient() {
  if (!browserClient) {
    browserClient = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { cookieOptions: { secure: process.env.NODE_ENV === 'production' } },
    )
  }
  return browserClient
}

export async function signInWithX() {
  const { error } = await getBrowserClient().auth.signInWithOAuth({
    provider: 'x',
    options: {
      redirectTo:
        process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
        `${window.location.origin}/auth/callback`,
    },
  })
  if (error) throw error
}

export async function signOut() {
  await fetch('/auth/signout', { method: 'POST' })
  await getBrowserClient().auth.signOut().catch(() => undefined)
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
  }
}

export async function api<T>(url: string, body?: unknown): Promise<T> {
  const response = await fetch(url, {
    method: body === undefined ? 'GET' : 'POST',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new ApiError(
      response.status,
      (data as { error?: string }).error ?? 'Something went wrong',
    )
  }
  return data as T
}

export const fetcher = <T,>(url: string) => api<T>(url)

/** Live milliseconds until the next Daily (midnight Central). Null until mounted. */
export function useDailyCountdown() {
  const [ms, setMs] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setMs(msUntilCentralMidnight())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  return ms
}
