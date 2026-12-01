import type { Mode, TierName } from './rules'

export type QuestionPayload = {
  roundId: string
  mode: Mode
  index: number
  tier: TierName
  seconds: number
  /** Seconds left on the server clock. Equals `seconds` for a fresh question. */
  secondsLeft: number
  question: string
  options: string[]
  lives: number
  score: number
}

export type FinalResult = {
  score: number
  tierReached: TierName
  avgMs: number
  questionsAnswered: number
  livesLeft: number
  rank: number | null
}

export type AnswerPayload = {
  correct: boolean
  correctAnswer: string
  explanation: string
  pointsEarned: number
  lives: number
  score: number
  finished: boolean
  final?: FinalResult
}

/** Returned by /next when the round is already over. */
export type FinishedPayload = {
  roundId: string
  mode: Mode
  finished: true
  final: FinalResult
}

export type MePayload = {
  signedIn: boolean
  handle: string | null
  avatar: string | null
  dailyPlayedToday: boolean
  dailyScore: number | null
  activeRound: { id: string; mode: Mode } | null
}

export type LeaderboardRow = {
  rank: number
  playerId: string
  handle: string | null
  avatar: string | null
  dailyScore: number | null
  dailyAvgMs: number | null
  iqBest: number | null
  iqAvgMs: number | null
}

export type LeaderboardPayload = {
  rows: LeaderboardRow[]
  /** The signed in player's row when it is outside the top 100. */
  pinned: LeaderboardRow | null
  meId: string | null
}
