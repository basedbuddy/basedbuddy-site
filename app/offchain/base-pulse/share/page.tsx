import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { PulseCredits } from '@/components/pulse/credits'
import { PieceHeader } from '@/components/site/piece-header'
import { getPulse } from '@/lib/pulse/server'
import {
  cardPath,
  dataVersion,
  parseVersion,
  parseView,
  PULSE_PATH,
  shareUrl,
  viewQuery,
} from '@/lib/pulse/shared'

type Props = {
  searchParams: Promise<{ m?: string | string[]; r?: string | string[]; v?: string | string[] }>
}

const title = 'Base Pulse | Based Buddy'
const description = 'Live Base stats from Base Pulse. Which number are you watching most?'

/**
 * The view plus the version that keys the card image. A version in the link is kept, so the link
 * X was given maps to its own image URL. Without one, the current data build supplies it.
 * The version never changes what the page renders.
 */
async function resolveView(searchParams: Props['searchParams']) {
  const params = await searchParams
  const { selection, range } = parseView(params)
  const version = parseVersion(params.v) ?? dataVersion((await getPulse()).generatedAt)
  return { selection, range, version }
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { selection, range, version } = await resolveView(searchParams)
  const image = { url: cardPath(selection, range, version), width: 1200, height: 675, alt: 'Base Pulse card' }
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [image],
      type: 'website',
      url: shareUrl(selection, range, version),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
      creator: '@Based_Buddy',
    },
  }
}

export default async function Page({ searchParams }: Props) {
  const { selection, range, version } = await resolveView(searchParams)
  const query = viewQuery(selection, range)

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <div className="max-w-7xl">
        <PieceHeader
          backHref={`${PULSE_PATH}?${query}`}
          backLabel="Back to Base Pulse"
          eyebrow={<span className="text-brand">TOOL</span>}
          title="Base Pulse"
          summary="Live Base stats, up or down, with no spin 🟦"
        />

        <div className="mt-10 max-w-4xl border border-line bg-panel">
          <img
            src={cardPath(selection, range, version)}
            alt={`Base Pulse card showing ${selection.length} selected Base metrics over ${range}`}
            width={1200}
            height={675}
            className="block aspect-[1200/675] h-auto w-full"
          />
        </div>

        <Link
          href={`${PULSE_PATH}?${query}`}
          className="group mt-8 inline-flex items-center gap-2.5 bg-brand px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
        >
          Open this view live
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <PulseCredits agenteconomy={process.env.PULSE_AGENTECONOMY_ENABLED === 'true'} />
      </div>
    </article>
  )
}
