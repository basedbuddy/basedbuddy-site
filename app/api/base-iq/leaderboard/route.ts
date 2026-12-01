import { NextResponse } from 'next/server'
import { fetchBoard, sortBoard } from '@/lib/base-iq/server/game'
import {
  createAdminClient,
  getSignedInUser,
  isBaseIqConfigured,
  jsonError,
  warmingUp,
} from '@/lib/base-iq/server/supabase'
import type { LeaderboardPayload } from '@/lib/base-iq/types'

export const dynamic = 'force-dynamic'

const TOP = 100

export async function GET() {
  if (!isBaseIqConfigured()) return warmingUp()
  try {
    const [user, board] = await Promise.all([
      getSignedInUser().catch(() => null),
      fetchBoard(createAdminClient()),
    ])
    const sorted = sortBoard(board)
    const rows = sorted.slice(0, TOP)
    const meId = user?.id ?? null
    const mine = meId ? sorted.find((row) => row.playerId === meId) : undefined

    const payload: LeaderboardPayload = {
      rows,
      pinned: mine && mine.rank > TOP ? mine : null,
      meId,
    }
    return NextResponse.json(payload)
  } catch (error) {
    console.error('[base-iq] leaderboard', error)
    return jsonError(500, 'Could not load the leaderboard')
  }
}
