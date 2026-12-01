import 'server-only'

import { createServerClient } from '@supabase/ssr'
import { createClient, type User } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export function isBaseIqConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      process.env.SUPABASE_SERVICE_ROLE_KEY,
  )
}

/** Cookie based client for reading the signed in user. Create one per request. */
export async function createRouteClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: { secure: process.env.NODE_ENV === 'production' },
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            )
          } catch {
            // Called from a Server Component. The proxy refreshes sessions.
          }
        },
      },
    },
  )
}

/** Service role client. Server route handlers only. */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )
}

export type AdminClient = ReturnType<typeof createAdminClient>

export async function getSignedInUser(): Promise<User | null> {
  const supabase = await createRouteClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

export function jsonError(status: number, error: string) {
  return NextResponse.json({ error }, { status })
}

export const warmingUp = () => jsonError(503, 'Base IQ is warming up')

export function playerFromUser(user: User) {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>
  const pick = (...keys: string[]) => {
    for (const key of keys) {
      const value = meta[key]
      if (typeof value === 'string' && value.length > 0) return value
    }
    return null
  }
  const avatar = pick('avatar_url', 'picture')
  return {
    id: user.id,
    x_handle: pick('user_name', 'preferred_username'),
    avatar_url: avatar ? avatar.replace('_normal', '_400x400') : null,
  }
}

export async function upsertPlayer(admin: AdminClient, user: User) {
  const { error } = await admin
    .from('players')
    .upsert(playerFromUser(user), { onConflict: 'id' })
  if (error) throw error
}
