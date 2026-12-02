import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import type { CSSProperties, ReactNode } from 'react'
import type { NextRequest } from 'next/server'
import { PixelCharacter } from '@/components/base-wrapped/pixel-character'
import {
  createAdminClient,
  isBaseIqConfigured,
} from '@/lib/base-iq/server/supabase'
import { readCached } from '@/lib/base-wrapped/server/lookup'
import {
  appsUsedText,
  formatStreak,
  formatTxs,
  isPeriod,
  isWallet,
  shortAddress,
  tierName,
  type Period,
  type WrappedResult,
} from '@/lib/base-wrapped/shared'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 15

const WIDTH = 1200
const HEIGHT = 675
const BG = '#0A0B0D'
const BLUE = '#0000FF'
const WHITE = '#FFFFFF'
const SOFT_BLUE = '#9FB4FF'
const MUTED = '#8A94A8'
const DIVIDER = '#282C3C'
const RIGHT_EDGE = 1160

/** Rough Geist Bold glyph width as a share of font size, used to keep text inside its column. */
const BOLD_CHAR_RATIO = 0.6
/** Mixed case app names run narrower than digits, so they get a tighter estimate. */
const APP_CHAR_RATIO = 0.54

const assetsDir = join(process.cwd(), 'assets', 'og')

async function loadResult(wallet: string | null, period: string | null) {
  if (!isWallet(wallet) || !isPeriod(period) || !isBaseIqConfigured()) return null
  try {
    return await readCached(createAdminClient(), wallet.toLowerCase(), period, {
      freshOnly: false,
    })
  } catch (error) {
    console.error('[base-wrapped] card', error)
    return null
  }
}

function Text({
  x,
  y,
  size,
  weight = 700,
  color = WHITE,
  style,
  children,
}: {
  x: number
  y: number
  size: number
  weight?: 400 | 500 | 700
  color?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        display: 'flex',
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1,
        color,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

function fitSize(text: string, maxWidth: number, size: number) {
  const width = text.length * size * BOLD_CHAR_RATIO
  return width <= maxWidth ? size : Math.floor(maxWidth / (text.length * BOLD_CHAR_RATIO))
}

function shorten(name: string, length: number) {
  return name.length <= length ? name : `${name.slice(0, Math.max(1, length - 3))}...`
}

/** Joins app names with two spaces, trimming the longest name until the line fits. */
function fitApps(names: string[], maxWidth: number, size: number) {
  const maxChars = Math.floor(maxWidth / (size * APP_CHAR_RATIO))
  const lengths = names.map((name) => name.length)
  const joined = () => names.map((name, i) => shorten(name, lengths[i])).join('  ')
  while (joined().length > maxChars) {
    let longest = 0
    lengths.forEach((length, i) => {
      if (length > lengths[longest]) longest = i
    })
    if (lengths[longest] <= 5) break
    lengths[longest] -= 1
  }
  return joined()
}

function Handle() {
  return (
    <div
      style={{
        position: 'absolute',
        left: 40,
        top: 624,
        width: RIGHT_EDGE - 40,
        display: 'flex',
        justifyContent: 'flex-end',
        fontSize: 22,
        fontWeight: 400,
        lineHeight: 1,
        color: MUTED,
      }}
    >
      @Based_Buddy
    </div>
  )
}

function Footer() {
  return (
    <>
      <Handle />
      <Text x={40} y={624} size={22} weight={400} color={MUTED}>
        All Roads Lead to Base
      </Text>
    </>
  )
}

function GenericCard() {
  return (
    <>
      <Text x={40} y={220} size={128} style={{ letterSpacing: '-0.04em' }}>
        Base Wrapped
      </Text>
      <Text x={44} y={380} size={38} weight={500} color={SOFT_BLUE}>
        All Roads Lead to Base
      </Text>
      <Handle />
    </>
  )
}

function Stat({ x, label, value }: { x: number; label: string; value: string }) {
  return (
    <>
      <Text x={x} y={360} size={22} weight={500} color={MUTED}>
        {label}
      </Text>
      <Text x={x} y={390} size={fitSize(value, 230, 48)}>
        {value}
      </Text>
    </>
  )
}

function WrappedCard({ result }: { result: WrappedResult }) {
  const period: Period = result.period
  const isAllTime = period === 'all'
  const busiest = result.busiestMonth ?? '-'
  const apps =
    result.topApps.length > 0
      ? fitApps(
          result.topApps.map((app) => app.label),
          RIGHT_EDGE - 700,
          28,
        )
      : appsUsedText(result.distinctApps)

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 40,
          width: 360,
          height: 360,
          borderRadius: 14,
          background: BLUE,
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 50,
          top: 50,
          width: 340,
          height: 340,
          background: BG,
          display: 'flex',
          paddingLeft: 2,
          paddingTop: 2,
        }}
      >
        <PixelCharacter tier={result.tier} />
      </div>

      <Text x={40} y={424} size={38}>
        {shortAddress(result.wallet)}
      </Text>
      <Text x={40} y={480} size={24} weight={500} color={SOFT_BLUE}>
        {isAllTime ? 'BASE WRAPPED ALL TIME' : `BASE WRAPPED ${period}`}
      </Text>

      <Text x={450} y={44} size={28} weight={500} color={SOFT_BLUE}>
        {isAllTime
          ? 'TRANSACTIONS ON BASE, ALL TIME'
          : `TRANSACTIONS ON BASE IN ${period}`}
      </Text>
      <Text
        x={450}
        y={76}
        size={fitSize(formatTxs(result), RIGHT_EDGE - 450, 170)}
        style={{ letterSpacing: '-0.04em' }}
      >
        {formatTxs(result)}
      </Text>

      <div
        style={{
          position: 'absolute',
          left: 450,
          top: 270,
          width: 330,
          height: 56,
          borderRadius: 10,
          background: BLUE,
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 22,
          fontSize: 38,
          fontWeight: 700,
          lineHeight: 1,
          color: WHITE,
        }}
      >
        {tierName(result.tier)}
      </div>

      <Stat x={450} label="ACTIVE DAYS" value={result.activeDays.toLocaleString('en-US')} />
      <Stat x={700} label="LONGEST STREAK" value={formatStreak(result.longestStreak)} />
      <Stat x={950} label="WALLET AGE" value={result.walletAge ?? '-'} />

      <div
        style={{
          position: 'absolute',
          left: 450,
          top: 470,
          width: RIGHT_EDGE - 450,
          height: 2,
          background: DIVIDER,
          display: 'flex',
        }}
      />

      <Text x={450} y={488} size={22} weight={500} color={MUTED}>
        BUSIEST MONTH
      </Text>
      <Text x={450} y={516} size={fitSize(busiest, 236, 34)}>
        {busiest}
      </Text>

      <Text x={700} y={488} size={22} weight={500} color={MUTED}>
        TOP APPS
      </Text>
      <Text
        x={700}
        y={522}
        size={28}
        style={{ maxWidth: RIGHT_EDGE - 700, overflow: 'hidden', whiteSpace: 'pre' }}
      >
        {apps}
      </Text>

      <Footer />
    </>
  )
}

export async function GET(request: NextRequest) {
  // The v parameter only busts caches, so the lookup reads just wallet and period.
  const params = request.nextUrl.searchParams
  const [result, geistBold, geistMedium, geistRegular] = await Promise.all([
    loadResult(params.get('wallet'), params.get('period')),
    readFile(join(assetsDir, 'Geist-Bold.woff')),
    readFile(join(assetsDir, 'Geist-Medium.ttf')),
    readFile(join(assetsDir, 'Geist-Regular.woff')),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          background: BG,
          fontFamily: 'Geist',
        }}
      >
        {result ? <WrappedCard result={result} /> : <GenericCard />}
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: 'Geist', data: geistRegular, weight: 400, style: 'normal' },
        { name: 'Geist', data: geistMedium, weight: 500, style: 'normal' },
        { name: 'Geist', data: geistBold, weight: 700, style: 'normal' },
      ],
      headers: {
        // The generic fallback stays short lived so a real card replaces it once the lookup is cached.
        'Cache-Control': result
          ? 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400'
          : 'public, max-age=60, s-maxage=60',
      },
    },
  )
}
