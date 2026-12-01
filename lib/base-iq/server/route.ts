import 'server-only'

import type { User } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { GameError } from './game'
import {
  createAdminClient,
  getSignedInUser,
  isBaseIqConfigured,
  jsonError,
  warmingUp,
  type AdminClient,
} from './supabase'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID.test(value)
}

export async function readJson(request: Request) {
  try {
    return (await request.json()) as Record<string, unknown>
  } catch {
    return {}
  }
}

/** Runs a handler for a signed in player, with consistent error responses. */
export async function withPlayer(
  handler: (ctx: { user: User; admin: AdminClient }) => Promise<unknown>,
) {
  if (!isBaseIqConfigured()) return warmingUp()
  try {
    const user = await getSignedInUser()
    if (!user) return jsonError(401, 'Sign in with X to play')
    const body = await handler({ user, admin: createAdminClient() })
    return body instanceof Response ? body : NextResponse.json(body)
  } catch (error) {
    if (error instanceof GameError) return jsonError(error.status, error.message)
    console.error('[base-iq]', error)
    return jsonError(500, 'Something went wrong. Try again.')
  }
}
