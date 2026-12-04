import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'
import { isAddressLike } from '@/lib/gm-config'
import {
  GM_BOARD_TAG,
  isGmBoardConfigured,
  readPlayer,
  registerPlayer,
} from '@/lib/gm-server'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { address?: unknown }
  if (!isAddressLike(body.address)) {
    return NextResponse.json({ error: 'Invalid address' }, { status: 400 })
  }
  if (!isGmBoardConfigured()) {
    return NextResponse.json({ error: 'Leaderboard is warming up' }, { status: 503 })
  }

  const address = body.address.toLowerCase() as `0x${string}`
  try {
    const player = await readPlayer(address)
    if (player.gmCount === 0) return NextResponse.json({ ok: true, registered: false })

    await registerPlayer(address)
    revalidateTag(GM_BOARD_TAG, { expire: 0 })
    return NextResponse.json({ ok: true, registered: true })
  } catch (error) {
    console.error('[gm] register', error)
    return NextResponse.json({ error: 'Could not register' }, { status: 500 })
  }
}
