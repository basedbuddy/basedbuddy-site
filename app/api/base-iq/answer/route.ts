import { GameError, answerQuestion, getRound } from '@/lib/base-iq/server/game'
import { isUuid, readJson, withPlayer } from '@/lib/base-iq/server/route'

export async function POST(request: Request) {
  const { roundId, choice } = await readJson(request)
  return withPlayer(async ({ user, admin }) => {
    if (!isUuid(roundId)) throw new GameError(400, 'Missing round')
    const validChoice =
      choice === null ||
      (typeof choice === 'number' &&
        Number.isInteger(choice) &&
        choice >= 0 &&
        choice <= 3)
    if (!validChoice) throw new GameError(400, 'Choice must be 0 to 3 or null')

    const round = await getRound(admin, roundId, user.id)
    if (!round) throw new GameError(404, 'Round not found')
    return answerQuestion(admin, round, choice as number | null)
  })
}
