import { GameError, getRound, issueQuestion } from '@/lib/base-iq/server/game'
import { isUuid, readJson, withPlayer } from '@/lib/base-iq/server/route'

export async function POST(request: Request) {
  const { roundId } = await readJson(request)
  return withPlayer(async ({ user, admin }) => {
    if (!isUuid(roundId)) throw new GameError(400, 'Missing round')
    const round = await getRound(admin, roundId, user.id)
    if (!round) throw new GameError(404, 'Round not found')
    return issueQuestion(admin, round)
  })
}
