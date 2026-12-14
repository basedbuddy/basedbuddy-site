import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'
import { getPulse } from '@/lib/pulse/server'
import {
  cardMetrics,
  changeLabel,
  dataAsOfDay,
  direction,
  formatPercent,
  formatValue,
  metricChange,
  metricValue,
  parseView,
  SECTIONS,
  windowLabel,
  type Direction,
  type Metric,
  type Range,
} from '@/lib/pulse/shared'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

const WIDTH = 1200
const HEIGHT = 675
const c = {
  bg: '#0b1020',
  panel: '#121a30',
  panelAlt: '#16203a',
  border: '#2a3a66',
  blue: '#0052ff',
  blueLight: '#4d8aff',
  up: '#3ddc97',
  down: '#ff6b6b',
  text: '#cfd8ff',
  muted: '#8fa0cc',
}

const changeColor: Record<Direction, string> = { up: c.up, down: c.down, flat: c.muted, none: c.muted }
const sectionTitle = new Map(SECTIONS.map((section) => [section.id, section.title]))
const assetsDir = join(process.cwd(), 'assets', 'og')

function Arrow({ dir }: { dir: Direction }) {
  const color = changeColor[dir]
  if (dir === 'up' || dir === 'down') {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18">
        <path d={dir === 'up' ? 'M9 2 L17 15 L1 15 Z' : 'M9 16 L17 3 L1 3 Z'} fill={color} />
      </svg>
    )
  }
  return <div style={{ display: 'flex', width: 16, height: 4, background: color }} />
}

function Tile({ metric, range, width }: { metric: Metric; range: Range; width: number }) {
  const change = metricChange(metric, range)
  const dir = direction(change)
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width,
        height: 200,
        padding: '22px 26px',
        background: c.panel,
        border: `2px solid ${c.border}`,
        borderRadius: 16,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 15, letterSpacing: 1.5, color: c.muted }}>
          {(sectionTitle.get(metric.section) ?? '').toUpperCase()}
        </div>
        <div
          style={{
            display: 'block',
            marginTop: 6,
            fontSize: 22,
            fontWeight: 700,
            color: c.text,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
          }}
        >
          {metric.label}
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 50, fontWeight: 700, lineHeight: 1, color: c.text }}>
        {formatValue(metricValue(metric, range), metric.unit)}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 20 }}>
        <Arrow dir={dir} />
        <div style={{ display: 'flex', fontWeight: 700, color: changeColor[dir] }}>{formatPercent(change)}</div>
        <div style={{ display: 'flex', color: c.muted }}>{changeLabel(metric, range)}</div>
        <div style={{ display: 'flex', marginLeft: 'auto', fontSize: 15, color: c.muted }}>
          {metric.scope ?? windowLabel(metric, range)}
        </div>
      </div>
    </div>
  )
}

/** Same rule as the tiles: the data day when it trails the fetch day, otherwise when the payload was built. */
function asOfLabel(shown: Metric[], generatedAt: string) {
  const days = shown
    .filter((metric) => dataAsOfDay(metric) !== null)
    .sort((a, b) => (b.asOf ?? '').localeCompare(a.asOf ?? ''))
  const latest = days[0] ? dataAsOfDay(days[0]) : null
  if (latest) return `Data as of ${latest} UTC`

  const date = new Date(generatedAt)
  const day = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' })
  return `As of ${day}, ${time} UTC`
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const { selection, range } = parseView({ m: params.get('m'), r: params.get('r') })
  const [pulse, bold, regular] = await Promise.all([
    getPulse(),
    readFile(join(assetsDir, 'Geist-Bold.woff')),
    readFile(join(assetsDir, 'Geist-Regular.woff')),
  ])

  const shown = cardMetrics(pulse.metrics, selection, range)
  const columns = Math.min(3, Math.max(1, shown.length))
  const gap = 16
  const tileWidth = Math.floor((WIDTH - 80 - gap * (columns - 1)) / columns)

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: WIDTH,
          height: HEIGHT,
          padding: 40,
          background: c.bg,
          fontFamily: 'Geist',
          color: c.text,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'flex', width: 30, height: 30, background: c.blue }} />
              <div style={{ display: 'flex', fontSize: 52, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1 }}>
                Base Pulse
              </div>
            </div>
            <div style={{ display: 'flex', marginTop: 12, fontSize: 20, color: c.muted }}>
              {asOfLabel(shown, pulse.generatedAt)}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              height: 48,
              padding: '0 22px',
              background: c.blue,
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
              color: c.text,
            }}
          >
            {`Range ${range}`}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap, marginTop: 30, flexGrow: 1, alignContent: 'flex-start' }}>
          {shown.length > 0 ? (
            shown.map((metric) => <Tile key={metric.id} metric={metric} range={range} width={tileWidth} />)
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: WIDTH - 80,
                height: 416,
                background: c.panelAlt,
                border: `2px solid ${c.border}`,
                borderRadius: 16,
                fontSize: 30,
                fontWeight: 700,
                color: c.text,
              }}
            >
              Live Base stats on basedbuddy.dev
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20 }}>
          <div style={{ display: 'flex', color: c.muted }}>All Roads Lead to Base</div>
          <div style={{ display: 'flex', fontWeight: 700, color: c.blueLight }}>basedbuddy.dev</div>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: 'Geist', data: regular, weight: 400, style: 'normal' },
        { name: 'Geist', data: bold, weight: 700, style: 'normal' },
      ],
      // The shared payload refreshes every 2 minutes, so the image must not outlive it by much.
      headers: { 'Cache-Control': 'public, max-age=60, s-maxage=60, stale-while-revalidate=60' },
    },
  )
}
