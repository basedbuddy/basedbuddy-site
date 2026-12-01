import { NextResponse } from 'next/server'
import { playerState } from '@/lib/base-iq/server/game'
import {
  createAdminClient,
  getSignedInUser,
  isBaseIqConfigured,
  jsonError,
  playerFromUser,
  warmingUp,
} from '@/lib/base-iq/server/supabase'
import type { MePayload } from '@/lib/base-iq/types'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!isBaseIqConfigured()) return warmingUp()
  try {
    const user = await getSignedInUser()
    if (!user) {
      const signedOut: MePayload = {
        signedIn: false,
        handle: null,
        avatar: null,
        dailyPlayedToday: false,
        dailyScore: null,
        activeRound: null,
      }
      return NextResponse.json(signedOut)
    }

    const admin = createAdminClient()
    const [{ data: player }, state] = await Promise.all([
      admin
        .from('players')
        .select('x_handle, avatar_url')
        .eq('id', user.id)
        .maybeSingle(),
      playerState(admin, user.id),
    ])
    const fallback = playerFromUser(user)

    const me: MePayload = {
      signedIn: true,
      handle: (player?.x_handle as string | null) ?? fallback.x_handle,
      avatar: (player?.avatar_url as string | null) ?? fallback.avatar_url,
      ...state,
    }
    return NextResponse.json(me)
  } catch (error) {
    console.error('[base-iq] me', error)
    return jsonError(500, 'Could not load your player')
  }
}
