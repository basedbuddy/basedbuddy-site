import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { CARD_HEIGHT, CARD_WIDTH, GmCard } from '@/components/gm/gm-card'
import { cardModel, isAddressLike, utcDay, type Player } from '@/lib/gm-config'
import { readPlayer, resolveName } from '@/lib/gm-server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 15

const assetsDir = join(process.cwd(), 'assets', 'og')

async function loadPlayer(address: string): Promise<Player | null> {
  if (!isAddressLike(address)) return null
  try {
    const player = await readPlayer(address)
    return player.gmCount > 0 ? player : null
  } catch (error) {
    console.error('[gm] card read', error)
    return null
  }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ address: string }> },
) {
  const { address } = await params
  const [player, name, geistBold, geistRegular, geistMono] = await Promise.all([
    loadPlayer(address),
    isAddressLike(address) ? resolveName(address) : Promise.resolve(null),
    readFile(join(assetsDir, 'Geist-Bold.woff')),
    readFile(join(assetsDir, 'Geist-Regular.woff')),
    readFile(join(assetsDir, 'GeistMono-Medium.woff')),
  ])

  const model = player
    ? cardModel(address.toLowerCase(), player, utcDay(), undefined, name)
    : cardModel(null, null, utcDay(), 'Say GM on Base')

  return new ImageResponse(<GmCard model={model} />, {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    fonts: [
      { name: 'Geist', data: geistRegular, weight: 400, style: 'normal' },
      { name: 'Geist', data: geistBold, weight: 700, style: 'normal' },
      { name: 'Geist Mono', data: geistMono, weight: 500, style: 'normal' },
    ],
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=600, stale-while-revalidate=3600' },
  })
}
