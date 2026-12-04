import { NextResponse, type NextRequest } from 'next/server'
import { isAddressLike } from '@/lib/gm-config'
import { getBoard, isGmBoardConfigured, withNames, type BoardPayload, type BoardRow } from '@/lib/gm-server'

export const dynamic = 'force-dynamic'

const TOP = 10

export async function GET(request: NextRequest) {
  if (!isGmBoardConfigured()) {
    return NextResponse.json({ error: 'Leaderboard is warming up' }, { status: 503 })
  }

  const param = request.nextUrl.searchParams.get('address')
  const address = isAddressLike(param) ? param.toLowerCase() : null

  try {
    const board = await getBoard()
    const top = board.rows.slice(0, TOP)
    const mine = address ? board.rows.find((row) => row.address === address) : undefined
    const pinned = mine && mine.rank > TOP ? mine : null

    const named = await withNames([...top, pinned])
    const payload: BoardPayload = {
      rows: named.slice(0, top.length).filter((row): row is BoardRow => row !== null),
      me: named[top.length] ?? null,
      playerCount: board.playerCount,
    }
    return NextResponse.json(payload)
  } catch (error) {
    console.error('[gm] leaderboard', error)
    return NextResponse.json({ error: 'Could not load the leaderboard' }, { status: 500 })
  }
}
