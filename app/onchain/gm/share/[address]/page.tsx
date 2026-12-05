import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import {
  cardPath,
  cardVersion,
  isAddressLike,
  shareUrl,
  shortAddress,
  SITE_URL,
  utcDay,
} from '@/lib/gm-config'
import { readPlayer, resolveName } from '@/lib/gm-server'

/** Any ?v param on this page is only there to bust X's cache, so it is never read. */
type Props = { params: Promise<{ address: string }> }

const title = 'GM from Based Buddy'
const description = 'Say GM on Base and build your streak at basedbuddy.dev'

/** Shared by metadata and the page so the player is read once per request. */
const readVersion = cache(async (wallet: `0x${string}`) => {
  try {
    const player = await readPlayer(wallet)
    return player.gmCount > 0 ? cardVersion(player, utcDay()) : undefined
  } catch (error) {
    console.error('[gm] share version read', error)
    return undefined
  }
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { address } = await params
  if (!isAddressLike(address)) return { title }
  const wallet = address.toLowerCase() as `0x${string}`
  const version = await readVersion(wallet)
  const image = { url: `${SITE_URL}${cardPath(wallet, version)}`, width: 1200, height: 675, alt: title }
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: shareUrl(wallet, version),
      siteName: 'Based Buddy',
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: '@Based_Buddy',
      images: [image.url],
    },
  }
}

export default async function Page({ params }: Props) {
  const { address } = await params
  if (!isAddressLike(address)) notFound()
  const wallet = address.toLowerCase() as `0x${string}`
  const [name, version] = await Promise.all([
    resolveName(wallet).catch(() => null),
    readVersion(wallet),
  ])

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <div className="max-w-5xl">
        <p className="font-mono text-xs tracking-[0.16em] text-brand">BUDDY GM</p>
        <h1 className="mt-5 text-[clamp(2.25rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.045em] text-fg">
          {title}
        </h1>

        <Image
          src={cardPath(wallet, version)}
          alt={`Buddy GM card for ${name ?? shortAddress(wallet)}`}
          width={1200}
          height={675}
          priority
          className="mt-10 h-auto w-full"
        />

        <Link
          href="/onchain/gm"
          className="mt-8 inline-flex h-14 items-center justify-center bg-brand px-8 text-lg font-bold text-white transition-colors hover:bg-brand/85"
        >
          Say GM yourself
        </Link>
      </div>
    </article>
  )
}
