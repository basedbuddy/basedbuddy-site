import { GameError, startRound } from '@/lib/base-iq/server/game'
import { readJson, withPlayer } from '@/lib/base-iq/server/route'
import { upsertPlayer } from '@/lib/base-iq/server/supabase'

export async function POST(request: Request) {
  const { mode } = await readJson(request)
  return withPlayer(async ({ user, admin }) => {
    if (mode !== 'normal' && mode !== 'daily') {
      throw new GameError(400, 'Pick a mode')
    }
    await upsertPlayer(admin, user)
    return startRound(admin, user.id, mode)
  })
}
