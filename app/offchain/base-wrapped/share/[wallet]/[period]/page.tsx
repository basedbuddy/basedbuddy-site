import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PieceHeader } from '@/components/site/piece-header'
import {
  BASE_WRAPPED_PATH,
  cardPath,
  isPeriod,
  isWallet,
} from '@/lib/base-wrapped/shared'

type Props = { params: Promise<{ wallet: string; period: string }> }

const title = 'Base Wrapped | Based Buddy'
const description = 'How far did you get on Base? Check your wallet.'

async function readParams(params: Props['params']) {
  const { wallet, period } = await params
  if (!isWallet(wallet) || !isPeriod(period)) return null
  return { wallet: wallet.toLowerCase(), period }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const parsed = await readParams(params)
  if (!parsed) return { title, description }
  const image = {
    url: cardPath(parsed.wallet, parsed.period),
    width: 1200,
    height: 675,
    alt: 'Base Wrapped card',
  }
  return {
    title,
    description,
    openGraph: { title, description, images: [image], type: 'website' },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
      creator: '@Based_Buddy',
    },
  }
}

export default async function Page({ params }: Props) {
  const parsed = await readParams(params)
  if (!parsed) notFound()

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref={BASE_WRAPPED_PATH}
        backLabel="Back to Base Wrapped"
        eyebrow={<span className="text-brand">TOOL</span>}
        title="Base Wrapped"
        summary="How far did you get on Base? Check your wallet 🟦"
      />

      <div className="mt-10 max-w-4xl border border-line bg-panel">
        <img
          src={cardPath(parsed.wallet, parsed.period)}
          alt="Base Wrapped card"
          width={1200}
          height={675}
          className="block aspect-[1200/675] h-auto w-full"
        />
      </div>

      <Link
        href={BASE_WRAPPED_PATH}
        className="group mt-8 inline-flex items-center gap-2.5 bg-brand px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
      >
        Check your own wallet
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>

      <p className="mt-16 font-mono text-xs tracking-[0.16em] text-dim">
        Base Wrapped uses public onchain data only.
      </p>
    </article>
  )
}
