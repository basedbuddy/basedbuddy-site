import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'
import {
  averageMs,
  fetchBoard,
  getRound,
  lastTierName,
  rankFor,
  type RoundRow,
} from '@/lib/base-iq/server/game'
import { isUuid } from '@/lib/base-iq/server/route'
import {
  createAdminClient,
  isBaseIqConfigured,
} from '@/lib/base-iq/server/supabase'
import { START_LIVES, formatScore, formatSeconds } from '@/lib/base-iq/rules'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 15

const WIDTH = 1200
const HEIGHT = 675
const BG = '#0A0B0D'
const BLUE = '#0000FF'
const PANEL = '#111317'
const LINE = '#1E2128'
const TEXT = '#E8EAED'
const MUTED = '#8A8F98'

const assetsDir = join(process.cwd(), 'assets', 'og')

type CardData = {
  handle: string | null
  avatar: string | null
  round: RoundRow
  rank: number | null
}

async function avatarDataUrl(url: string | null) {
  if (!url) return null
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1500) })
    if (!response.ok) return null
    const type = response.headers.get('content-type') ?? 'image/jpeg'
    if (!type.startsWith('image/')) return null
    const buffer = Buffer.from(await response.arrayBuffer())
    return `data:${type};base64,${buffer.toString('base64')}`
  } catch {
    return null
  }
}

function formatDailyDate(date: string | null) {
  if (!date) return ''
  const [year, month, day] = date.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

async function loadCard(roundId: string | null): Promise<CardData | null> {
  if (!roundId || !isUuid(roundId) || !isBaseIqConfigured()) return null
  try {
    const admin = createAdminClient()
    const round = await getRound(admin, roundId)
    if (!round) return null
    const playerLookup = admin
      .from('players')
      .select('x_handle, avatar_url')
      .eq('id', round.player_id)
      .maybeSingle()
      .then(({ data }) => data)
    const avatarLookup = playerLookup.then((player) =>
      avatarDataUrl((player?.avatar_url as string | null) ?? null),
    )
    const [player, avatar, board] = await Promise.all([
      playerLookup,
      avatarLookup,
      fetchBoard(admin).catch(() => []),
    ])
    return {
      handle: (player?.x_handle as string | null) ?? null,
      avatar,
      round,
      rank: rankFor(board, round.player_id, round.mode),
    }
  } catch (error) {
    console.error('[base-iq] card', error)
    return null
  }
}

function Square({ on, size = 28 }: { on: boolean; size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 6,
        background: on ? BLUE : LINE,
        display: 'flex',
      }}
    />
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          fontFamily: 'Geist Mono',
          fontSize: 18,
          letterSpacing: '0.16em',
          color: MUTED,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 44, fontWeight: 700, color: TEXT }}>{value}</div>
    </div>
  )
}

export async function GET(request: NextRequest) {
  const roundId = request.nextUrl.searchParams.get('round')
  const [card, geistBold, geistRegular, geistMono] = await Promise.all([
    loadCard(roundId),
    readFile(join(assetsDir, 'Geist-Bold.woff')),
    readFile(join(assetsDir, 'Geist-Regular.woff')),
    readFile(join(assetsDir, 'GeistMono-Medium.woff')),
  ])
  const avatar = card?.avatar ?? null

  const round = card?.round
  const isDaily = round?.mode === 'daily'
  const handle = card?.handle ? `@${card.handle}` : 'A Base player'
  const tier = round ? lastTierName(round).toUpperCase() : 'BASE IQ'
  const livesLeft = round ? Math.max(0, round.lives) : START_LIVES

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: BLUE,
          padding: 16,
          fontFamily: 'Geist',
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            background: BG,
            padding: '48px 56px 36px',
          }}
        >
          <div style={{ flex: 1, display: 'flex', gap: 56 }}>
            <div
              style={{
                width: 300,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 24,
              }}
            >
              {avatar ? (
                <img
                  src={avatar}
                  alt=""
                  width={240}
                  height={240}
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: 36,
                    border: `6px solid ${BLUE}`,
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: 36,
                    border: `6px solid ${BLUE}`,
                    background: PANEL,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 120,
                    fontWeight: 700,
                    color: TEXT,
                  }}
                >
                  {(card?.handle ?? 'B').charAt(0).toUpperCase()}
                </div>
              )}
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 700,
                  color: TEXT,
                  maxWidth: 300,
                  display: 'flex',
                }}
              >
                {handle}
              </div>
              {isDaily && (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    fontFamily: 'Geist Mono',
                    fontSize: 18,
                    letterSpacing: '0.16em',
                  }}
                >
                  <div style={{ color: BLUE, display: 'flex' }}>
                    DAILY CHALLENGE
                  </div>
                  <div style={{ color: MUTED, display: 'flex' }}>
                    {formatDailyDate(round?.daily_date ?? null).toUpperCase()}
                  </div>
                </div>
              )}
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  fontFamily: 'Geist Mono',
                  fontSize: 22,
                  letterSpacing: '0.2em',
                  color: MUTED,
                  display: 'flex',
                }}
              >
                BASE IQ
              </div>
              <div
                style={{
                  fontSize: round ? 168 : 120,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: '-0.05em',
                  color: TEXT,
                  marginTop: 8,
                  display: 'flex',
                }}
              >
                {round ? formatScore(round.score) : 'Play now'}
              </div>
              <div style={{ display: 'flex', marginTop: 20 }}>
                <div
                  style={{
                    display: 'flex',
                    background: BLUE,
                    color: '#FFFFFF',
                    fontFamily: 'Geist Mono',
                    fontSize: 22,
                    letterSpacing: '0.16em',
                    padding: '10px 18px',
                    borderRadius: 8,
                  }}
                >
                  {tier}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 56, marginTop: 'auto' }}>
                <Stat
                  label="AVG TIME"
                  value={round ? formatSeconds(averageMs(round)) || '0.0s' : 'Fast'}
                />
                <Stat
                  label="RANK"
                  value={card?.rank ? `#${card.rank}` : 'Unranked'}
                />
                <Stat
                  label="QUESTIONS"
                  value={round ? String(round.answered_count) : String(10)}
                />
              </div>
              {!isDaily && (
                <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
                  {Array.from({ length: START_LIVES }, (_, i) => (
                    <Square key={i} on={i < livesLeft} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: `1px solid ${LINE}`,
              paddingTop: 24,
              marginTop: 28,
              fontFamily: 'Geist Mono',
              fontSize: 20,
              letterSpacing: '0.12em',
              color: MUTED,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Square on size={18} />
              All Roads Lead to Base
            </div>
            <div style={{ display: 'flex', color: TEXT }}>@Based_Buddy</div>
          </div>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: 'Geist', data: geistRegular, weight: 400, style: 'normal' },
        { name: 'Geist', data: geistBold, weight: 700, style: 'normal' },
        { name: 'Geist Mono', data: geistMono, weight: 500, style: 'normal' },
      ],
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
      },
    },
  )
}
