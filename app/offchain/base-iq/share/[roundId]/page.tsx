import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { PieceHeader } from '@/components/site/piece-header'
import { BASE_IQ_PATH, cardPath } from '@/lib/base-iq/paths'

type Props = { params: Promise<{ roundId: string }> }

const title = 'Base IQ | Based Buddy'
const description = 'How well do you really know Base? Can you beat this score? 🟦'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { roundId } = await params
  const image = { url: cardPath(roundId), width: 1200, height: 675, alt: 'Base IQ score card' }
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
  const { roundId } = await params

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref={BASE_IQ_PATH}
        backLabel="Back to Base IQ"
        eyebrow={<span className="text-brand">GAME</span>}
        title="Base IQ"
        summary="Think you know Base better? Prove it 🟦"
      />

      <div className="mt-10 max-w-4xl border border-line bg-panel">
        <img
          src={cardPath(roundId)}
          alt="Base IQ score card"
          width={1200}
          height={675}
          className="block aspect-[1200/675] h-auto w-full"
        />
      </div>

      <Link
        href={BASE_IQ_PATH}
        className="group mt-8 inline-flex items-center gap-2.5 bg-brand px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
      >
        Play Base IQ
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>

      <p className="mt-16 font-mono text-xs tracking-[0.16em] text-dim">
        All Roads Lead to Base 🟦
      </p>
    </article>
  )
}
