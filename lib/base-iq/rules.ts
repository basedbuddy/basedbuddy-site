/**
 * Base IQ rules shared by the server (which enforces them) and the client
 * (which only uses them for display). Nothing secret lives here.
 */

export type Mode = 'normal' | 'daily'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type TierName = 'Base Rookie' | 'Base Bro' | 'Based'

export type Tier = {
  name: TierName
  pool: Difficulty
  seconds: number
  base: number
}

export const START_LIVES = 3
export const DAILY_LENGTH = 10
export const DAILY_MEDIUM_COUNT = 4
export const DAILY_HARD_COUNT = 6
export const NETWORK_GRACE_MS = 1500
export const REVEAL_MS = 2500

const ROOKIE: Tier = { name: 'Base Rookie', pool: 'easy', seconds: 15, base: 100 }
const BRO: Tier = { name: 'Base Bro', pool: 'medium', seconds: 12, base: 200 }
const BASED: Tier = { name: 'Based', pool: 'hard', seconds: 10, base: 300 }

/** Normal mode tier boundaries (0 based question index). */
export const NORMAL_BRO_START = 12
export const NORMAL_BASED_START = 25
/** Daily mode tier boundary. */
export const DAILY_BASED_START = DAILY_MEDIUM_COUNT

export function tierFor(mode: Mode, index: number): Tier {
  if (mode === 'daily') return index < DAILY_BASED_START ? BRO : BASED
  if (index < NORMAL_BRO_START) return ROOKIE
  if (index < NORMAL_BASED_START) return BRO
  return BASED
}

export function pointsFor(tier: Tier, remainingMs: number) {
  const totalMs = tier.seconds * 1000
  const remaining = Math.min(Math.max(remainingMs, 0), totalMs)
  return tier.base + Math.round((tier.base * 0.5 * remaining) / totalMs)
}

/* -------------------------------------------------------------------------- */
/* Deterministic randomness for the Daily                                     */
/* -------------------------------------------------------------------------- */

export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** FNV-1a hash so the date string becomes a 32 bit seed. */
export function seedFromString(value: string) {
  let hash = 0x811c9dc5
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

export function seededShuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/* -------------------------------------------------------------------------- */
/* Central time                                                               */
/* -------------------------------------------------------------------------- */

export const DAILY_TIME_ZONE = 'America/Chicago'

/** Today's date in Central time as YYYY-MM-DD. */
export function centralDate(now: Date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: DAILY_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/** Milliseconds until the next midnight in Central time. */
export function msUntilCentralMidnight(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: DAILY_TIME_ZONE,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const read = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0)
  const elapsed =
    ((read('hour') * 60 + read('minute')) * 60 + read('second')) * 1000 +
    now.getMilliseconds()
  return Math.max(0, 24 * 60 * 60 * 1000 - elapsed)
}

/* -------------------------------------------------------------------------- */
/* Formatting                                                                 */
/* -------------------------------------------------------------------------- */

export function formatSeconds(ms: number | null | undefined) {
  if (ms === null || ms === undefined || Number.isNaN(ms)) return ''
  return `${(ms / 1000).toFixed(1)}s`
}

export function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':')
}

export function formatScore(score: number) {
  return score.toLocaleString('en-US')
}
