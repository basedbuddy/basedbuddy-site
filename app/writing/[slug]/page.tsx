import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Pager, type PagerLink } from '@/components/site/pager'
import { PieceHeader } from '@/components/site/piece-header'
import { PieceTag } from '@/components/site/piece-tag'
import { Body } from '@/components/site/rich-text'
import { getPiece, pieces } from '@/lib/site-content'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const piece = getPiece(slug)
  if (!piece) return {}
  return {
    title: `${piece.title} | Based Buddy`,
    description: piece.summary,
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const piece = getPiece(slug)
  if (!piece) notFound()

  const header = (
    <PieceHeader
      backHref="/writing"
      backLabel="Back to Writing"
      eyebrow={
        <>
          <PieceTag type={piece.type} />
          <span className="text-brand">{piece.date}</span>
        </>
      }
      title={piece.title}
      summary={piece.summary}
    />
  )

  if (piece.type === 'book') {
    return (
      <div className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        {header}
        {piece.chapters.length > 0 && (
          <ol className="mt-12 max-w-3xl border-t border-line md:mt-14">
            {piece.chapters.map((chapter, index) => (
              <li key={chapter.slug}>
                {chapter.comingSoon ? (
                  <div className="grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 border-b border-line py-5 md:grid-cols-[3.5rem_1fr_auto] md:py-6">
                    <span className="pt-1 font-mono text-sm tracking-[0.1em] text-dim">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="block">
                      <span className="block text-xl font-bold tracking-[-0.025em] text-dim md:text-2xl">
                        {chapter.title}
                      </span>
                      <span className="mt-1 block text-base leading-relaxed text-dim">
                        {chapter.summary}
                      </span>
                    </span>
                    <span className="mt-1.5 shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-dim">
                      Coming soon
                    </span>
                  </div>
                ) : (
                  <Link
                    href={`/writing/${piece.slug}/${chapter.slug}`}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 border-b border-line py-5 md:grid-cols-[3.5rem_1fr_auto] md:py-6"
                  >
                    <span className="pt-1 font-mono text-sm tracking-[0.1em] text-brand">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="block">
                      <span className="block text-xl font-bold tracking-[-0.025em] text-fg transition-colors group-hover:text-brand md:text-2xl">
                        {chapter.title}
                      </span>
                      <span className="mt-1 block text-base leading-relaxed text-dim">
                        {chapter.summary}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-5 shrink-0 text-fg transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                    />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    )
  }

  const index = pieces.findIndex((entry) => entry.slug === piece.slug)
  const toLink = (entry: (typeof pieces)[number], label: string): PagerLink => ({
    href: `/writing/${entry.slug}`,
    label,
    title: entry.title,
  })
  const previous = pieces[index - 1]
  const next = pieces[index + 1]

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      {header}
      <div className="mt-12 md:mt-14">
        <Body blocks={piece.body} />
      </div>
      <Pager
        previous={previous ? toLink(previous, 'Previous') : undefined}
        next={next ? toLink(next, 'Next') : undefined}
      />
    </article>
  )
}
