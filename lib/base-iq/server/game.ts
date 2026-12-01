import 'server-only'

import { randomInt } from 'node:crypto'
import {
  DAILY_HARD_COUNT,
  DAILY_LENGTH,
  DAILY_MEDIUM_COUNT,
  NETWORK_GRACE_MS,
  START_LIVES,
  centralDate,
  mulberry32,
  pointsFor,
  seedFromString,
  seededShuffle,
  tierFor,
  type Difficulty,
  type Mode,
} from '../rules'
import type {
  AnswerPayload,
  FinalResult,
  FinishedPayload,
  LeaderboardRow,
  QuestionPayload,
} from '../types'
import type { AdminClient } from './supabase'

export class GameError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
  }
}

/* -------------------------------------------------------------------------- */
/* Rows                                                                       */
/* -------------------------------------------------------------------------- */

export type RoundRow = {
  id: string
  player_id: string
  mode: Mode
  daily_date: string | null
  status: 'active' | 'finished'
  lives: number
  score: number
  correct_count: number
  answered_count: number
  total_time_ms: number
  question_index: number
  current_question_id: string | null
  current_options: string[] | null
  question_sent_at: string | null
  asked_ids: string[] | null
  started_at: string | null
  finished_at: string | null
}

type QuestionRow = {
  id: string
  question: string
  options: string[]
  explanation: string | null
}

export const ROUND_COLUMNS =
  'id, player_id, mode, daily_date, status, lives, score, correct_count, answered_count, total_time_ms, question_index, current_question_id, current_options, question_sent_at, asked_ids, started_at, finished_at'

const num = (value: unknown) => {
  if (value === null || value === undefined) return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

function normalizeRound(row: Record<string, unknown>): RoundRow {
  const round = row as unknown as RoundRow
  return {
    ...round,
    lives: num(row.lives) ?? START_LIVES,
    score: num(row.score) ?? 0,
    correct_count: num(row.correct_count) ?? 0,
    answered_count: num(row.answered_count) ?? 0,
    total_time_ms: num(row.total_time_ms) ?? 0,
    question_index: num(row.question_index) ?? 0,
    asked_ids: Array.isArray(row.asked_ids) ? (row.asked_ids as string[]) : [],
    current_options: Array.isArray(row.current_options)
      ? (row.current_options as string[])
      : null,
  }
}

export async function getRound(
  admin: AdminClient,
  roundId: string,
  playerId?: string,
) {
  let query = admin.from('rounds').select(ROUND_COLUMNS).eq('id', roundId)
  if (playerId) query = query.eq('player_id', playerId)
  const { data, error } = await query.maybeSingle()
  if (error) throw error
  return data ? normalizeRound(data) : null
}

async function getQuestion(admin: AdminClient, id: string) {
  const { data, error } = await admin
    .from('questions')
    .select('id, question, options, explanation')
    .eq('id', id)
    .single()
  if (error) throw error
  return data as QuestionRow
}

async function poolIds(admin: AdminClient, difficulty: Difficulty) {
  const { data, error } = await admin
    .from('questions')
    .select('id')
    .eq('difficulty', difficulty)
    .order('id', { ascending: true })
    .limit(5000)
  if (error) throw error
  return (data ?? [])
    .map((row) => row.id as string)
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
}

/* -------------------------------------------------------------------------- */
/* Question selection                                                         */
/* -------------------------------------------------------------------------- */

/** Same 10 questions, in the same order, for everyone on a given Central date. */
async function dailySequence(admin: AdminClient, date: string) {
  const [medium, hard] = await Promise.all([
    poolIds(admin, 'medium'),
    poolIds(admin, 'hard'),
  ])
  const random = mulberry32(seedFromString(date))
  return [
    ...seededShuffle(medium, random).slice(0, DAILY_MEDIUM_COUNT),
    ...seededShuffle(hard, random).slice(0, DAILY_HARD_COUNT),
  ]
}

const FALLBACK_POOLS: Record<Difficulty, Difficulty[]> = {
  easy: ['easy', 'medium', 'hard'],
  medium: ['medium', 'hard'],
  hard: ['hard'],
}

async function pickNextQuestionId(
  admin: AdminClient,
  round: Pick<RoundRow, 'mode' | 'question_index' | 'asked_ids' | 'daily_date'>,
) {
  if (round.mode === 'daily') {
    if (round.question_index >= DAILY_LENGTH || !round.daily_date) return null
    const sequence = await dailySequence(admin, round.daily_date)
    return sequence[round.question_index] ?? null
  }

  const asked = new Set(round.asked_ids ?? [])
  const tier = tierFor('normal', round.question_index)
  for (const pool of FALLBACK_POOLS[tier.pool]) {
    const unused = (await poolIds(admin, pool)).filter((id) => !asked.has(id))
    if (unused.length > 0) return unused[randomInt(unused.length)]
  }
  return null
}

function shuffleOptions(options: string[]) {
  const result = [...options]
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/* -------------------------------------------------------------------------- */
/* Ranking                                                                    */
/* -------------------------------------------------------------------------- */

type BoardRecord = {
  player_id: string
  x_handle: string | null
  avatar_url: string | null
  iq_best: number | null
  iq_avg_ms: number | null
  daily_score: number | null
  daily_avg_ms: number | null
}

const desc = (a: number | null, b: number | null) =>
  a === b ? 0 : a === null ? 1 : b === null ? -1 : b - a
const asc = (a: number | null, b: number | null) =>
  a === b ? 0 : a === null ? 1 : b === null ? -1 : a - b

export async function fetchBoard(admin: AdminClient): Promise<BoardRecord[]> {
  const { data, error } = await admin
    .from('leaderboard')
    .select(
      'player_id, x_handle, avatar_url, iq_best, iq_avg_ms, daily_score, daily_avg_ms',
    )
    .limit(10000)
  if (error) throw error
  return (data ?? [])
    .map((row) => ({
      player_id: row.player_id as string,
      x_handle: (row.x_handle as string | null) ?? null,
      avatar_url: (row.avatar_url as string | null) ?? null,
      iq_best: num(row.iq_best),
      iq_avg_ms: num(row.iq_avg_ms),
      daily_score: num(row.daily_score),
      daily_avg_ms: num(row.daily_avg_ms),
    }))
    .filter((row) => row.iq_best !== null || row.daily_score !== null)
}

export function sortBoard(rows: BoardRecord[]): LeaderboardRow[] {
  return [...rows]
    .sort(
      (a, b) =>
        desc(a.iq_best, b.iq_best) ||
        asc(a.iq_avg_ms, b.iq_avg_ms) ||
        desc(a.daily_score, b.daily_score),
    )
    .map((row, index) => ({
      rank: index + 1,
      playerId: row.player_id,
      handle: row.x_handle,
      avatar: row.avatar_url,
      dailyScore: row.daily_score,
      dailyAvgMs: row.daily_avg_ms,
      iqBest: row.iq_best,
      iqAvgMs: row.iq_avg_ms,
    }))
}

/** Daily rank among today's Daily scores, Base IQ rank among best scores. */
export function rankFor(rows: BoardRecord[], playerId: string, mode: Mode) {
  const ranked =
    mode === 'daily'
      ? rows
          .filter((row) => row.daily_score !== null)
          .sort(
            (a, b) =>
              desc(a.daily_score, b.daily_score) ||
              asc(a.daily_avg_ms, b.daily_avg_ms),
          )
      : rows
          .filter((row) => row.iq_best !== null)
          .sort(
            (a, b) => desc(a.iq_best, b.iq_best) || asc(a.iq_avg_ms, b.iq_avg_ms),
          )
  const position = ranked.findIndex((row) => row.player_id === playerId)
  return position === -1 ? null : position + 1
}

/* -------------------------------------------------------------------------- */
/* Payloads                                                                   */
/* -------------------------------------------------------------------------- */

export function lastTierName(round: RoundRow) {
  return tierFor(round.mode, Math.max(0, round.question_index - 1)).name
}

export function averageMs(round: RoundRow) {
  return round.answered_count > 0
    ? Math.round(round.total_time_ms / round.answered_count)
    : 0
}

export async function buildFinal(
  admin: AdminClient,
  round: RoundRow,
): Promise<FinalResult> {
  let rank: number | null = null
  try {
    rank = rankFor(await fetchBoard(admin), round.player_id, round.mode)
  } catch {
    rank = null
  }
  return {
    score: round.score,
    tierReached: lastTierName(round),
    avgMs: averageMs(round),
    questionsAnswered: round.answered_count,
    livesLeft: round.mode === 'normal' ? Math.max(0, round.lives) : 0,
    rank,
  }
}

async function finishedPayload(
  admin: AdminClient,
  round: RoundRow,
): Promise<FinishedPayload> {
  return {
    roundId: round.id,
    mode: round.mode,
    finished: true,
    final: await buildFinal(admin, round),
  }
}

function questionPayload(
  round: RoundRow,
  question: QuestionRow,
  options: string[],
  secondsLeft: number,
): QuestionPayload {
  const tier = tierFor(round.mode, round.question_index)
  return {
    roundId: round.id,
    mode: round.mode,
    index: round.question_index,
    tier: tier.name,
    seconds: tier.seconds,
    secondsLeft: Math.max(0, Math.min(tier.seconds, secondsLeft)),
    question: question.question,
    options,
    lives: round.lives,
    score: round.score,
  }
}

async function pendingPayload(admin: AdminClient, round: RoundRow) {
  const question = await getQuestion(admin, round.current_question_id!)
  const tier = tierFor(round.mode, round.question_index)
  const elapsed = round.question_sent_at
    ? Date.now() - Date.parse(round.question_sent_at)
    : 0
  const secondsLeft = (tier.seconds * 1000 - elapsed) / 1000
  return questionPayload(
    round,
    question,
    round.current_options ?? [],
    Math.round(secondsLeft * 10) / 10,
  )
}

/* -------------------------------------------------------------------------- */
/* Round lifecycle                                                            */
/* -------------------------------------------------------------------------- */

async function finishRound(admin: AdminClient, round: RoundRow) {
  const { data, error } = await admin
    .from('rounds')
    .update({
      status: 'finished',
      finished_at: new Date().toISOString(),
      current_question_id: null,
      current_options: null,
      question_sent_at: null,
    })
    .eq('id', round.id)
    .select(ROUND_COLUMNS)
    .single()
  if (error) throw error
  return normalizeRound(data)
}

export async function issueQuestion(
  admin: AdminClient,
  round: RoundRow,
): Promise<QuestionPayload | FinishedPayload> {
  if (round.status === 'finished') return finishedPayload(admin, round)
  if (round.current_question_id) return pendingPayload(admin, round)

  const nextId = await pickNextQuestionId(admin, round)
  if (!nextId) return finishedPayload(admin, await finishRound(admin, round))

  const question = await getQuestion(admin, nextId)
  const options = shuffleOptions(question.options)

  const { data, error } = await admin
    .from('rounds')
    .update({
      current_question_id: question.id,
      current_options: options,
      question_sent_at: new Date().toISOString(),
      asked_ids: [...(round.asked_ids ?? []), question.id],
    })
    .eq('id', round.id)
    .eq('status', 'active')
    .is('current_question_id', null)
    .select(ROUND_COLUMNS)
    .maybeSingle()
  if (error) throw error

  if (!data) {
    // Another request issued a question first. Return whatever is pending now.
    const latest = await getRound(admin, round.id)
    if (!latest) throw new GameError(404, 'Round not found')
    return issueQuestion(admin, latest)
  }

  const saved = normalizeRound(data)
  return questionPayload(saved, question, options, tierFor(saved.mode, saved.question_index).seconds)
}

export async function answerQuestion(
  admin: AdminClient,
  round: RoundRow,
  choice: number | null,
): Promise<AnswerPayload> {
  if (round.status !== 'active') throw new GameError(409, 'Round is over')
  if (!round.current_question_id || !round.question_sent_at) {
    throw new GameError(409, 'No question is waiting for an answer')
  }

  const tier = tierFor(round.mode, round.question_index)
  const limitMs = tier.seconds * 1000
  const elapsed = Math.max(0, Date.now() - Date.parse(round.question_sent_at))
  const question = await getQuestion(admin, round.current_question_id)
  const options = round.current_options ?? []

  const timedOut = choice === null || elapsed > limitMs + NETWORK_GRACE_MS
  const correct =
    !timedOut && choice !== null && options[choice] === question.options[0]
  const pointsEarned = correct ? pointsFor(tier, limitMs - elapsed) : 0
  const lives =
    round.mode === 'normal' && !correct ? round.lives - 1 : round.lives
  const nextIndex = round.question_index + 1

  const update: Record<string, unknown> = {
    score: round.score + pointsEarned,
    correct_count: round.correct_count + (correct ? 1 : 0),
    answered_count: round.answered_count + 1,
    total_time_ms: round.total_time_ms + Math.min(elapsed, limitMs),
    lives,
    question_index: nextIndex,
    current_question_id: null,
    current_options: null,
    question_sent_at: null,
  }

  let finished =
    round.mode === 'daily' ? nextIndex >= DAILY_LENGTH : lives <= 0
  if (!finished && round.mode === 'normal') {
    const nextId = await pickNextQuestionId(admin, {
      mode: round.mode,
      daily_date: round.daily_date,
      question_index: nextIndex,
      asked_ids: round.asked_ids,
    })
    if (!nextId) finished = true
  }
  if (finished) {
    update.status = 'finished'
    update.finished_at = new Date().toISOString()
  }

  const { data, error } = await admin
    .from('rounds')
    .update(update)
    .eq('id', round.id)
    .eq('status', 'active')
    .eq('current_question_id', round.current_question_id)
    .select(ROUND_COLUMNS)
    .maybeSingle()
  if (error) throw error
  if (!data) throw new GameError(409, 'That question was already answered')

  const saved = normalizeRound(data)
  return {
    correct,
    correctAnswer: question.options[0],
    explanation: question.explanation ?? '',
    pointsEarned,
    lives: saved.lives,
    score: saved.score,
    finished,
    ...(finished ? { final: await buildFinal(admin, saved) } : {}),
  }
}

export async function startRound(
  admin: AdminClient,
  playerId: string,
  mode: Mode,
) {
  if (mode === 'normal') {
    const { data: stale, error: staleError } = await admin
      .from('rounds')
      .select('id')
      .eq('player_id', playerId)
      .eq('mode', 'normal')
      .eq('status', 'active')
    if (staleError) throw staleError
    for (const row of stale ?? []) {
      const old = await getRound(admin, row.id as string)
      if (old) await finishRound(admin, old)
    }

    const { data, error } = await admin
      .from('rounds')
      .insert({
        player_id: playerId,
        mode: 'normal',
        status: 'active',
        lives: START_LIVES,
        score: 0,
        correct_count: 0,
        answered_count: 0,
        total_time_ms: 0,
        question_index: 0,
        asked_ids: [],
      })
      .select(ROUND_COLUMNS)
      .single()
    if (error) throw error
    return issueQuestion(admin, normalizeRound(data))
  }

  const today = centralDate()
  const existing = await findDaily(admin, playerId, today)
  if (existing) {
    if (existing.status === 'active') return issueQuestion(admin, existing)
    throw new GameError(409, 'already played')
  }

  const { data, error } = await admin
    .from('rounds')
    .insert({
      player_id: playerId,
      mode: 'daily',
      daily_date: today,
      status: 'active',
      lives: START_LIVES,
      score: 0,
      correct_count: 0,
      answered_count: 0,
      total_time_ms: 0,
      question_index: 0,
      asked_ids: [],
    })
    .select(ROUND_COLUMNS)
    .single()

  if (error) {
    if (error.code === '23505') {
      const raced = await findDaily(admin, playerId, today)
      if (raced?.status === 'active') return issueQuestion(admin, raced)
      throw new GameError(409, 'already played')
    }
    throw error
  }
  return issueQuestion(admin, normalizeRound(data))
}

async function findDaily(admin: AdminClient, playerId: string, date: string) {
  const { data, error } = await admin
    .from('rounds')
    .select(ROUND_COLUMNS)
    .eq('player_id', playerId)
    .eq('mode', 'daily')
    .eq('daily_date', date)
    .maybeSingle()
  if (error) throw error
  return data ? normalizeRound(data) : null
}

/** State for /me: today's Daily and any round that can be resumed. */
export async function playerState(admin: AdminClient, playerId: string) {
  const today = centralDate()
  const { data, error } = await admin
    .from('rounds')
    .select(ROUND_COLUMNS)
    .eq('player_id', playerId)
    .or(`status.eq.active,daily_date.eq.${today}`)
    .order('started_at', { ascending: false })
  if (error) throw error

  const rounds = (data ?? []).map(normalizeRound)
  const daily = rounds.find(
    (round) => round.mode === 'daily' && round.daily_date === today,
  )

  // A Daily left open past midnight can never be finished, so close it.
  for (const round of rounds) {
    if (
      round.mode === 'daily' &&
      round.status === 'active' &&
      round.daily_date !== today
    ) {
      await finishRound(admin, round)
    }
  }

  const activeDaily = daily?.status === 'active' ? daily : null
  const activeNormal = rounds.find(
    (round) => round.mode === 'normal' && round.status === 'active',
  )
  const active = activeDaily ?? activeNormal ?? null

  return {
    dailyPlayedToday: daily?.status === 'finished',
    dailyScore: daily?.status === 'finished' ? daily.score : null,
    activeRound: active ? { id: active.id, mode: active.mode } : null,
  }
}
