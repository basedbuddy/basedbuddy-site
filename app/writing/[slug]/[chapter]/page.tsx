import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Pager } from '@/components/site/pager'
import { PieceHeader } from '@/components/site/piece-header'
import { Body } from '@/components/site/rich-text'
import { type Chapter, getPiece, pieces } from '@/lib/site-content'

type Props = { params: Promise<{ slug: string; chapter: string }> }

export function generateStaticParams() {
  return pieces.flatMap((piece) =>
    piece.type === 'book'
      ? piece.chapters
          .filter((chapter) => !chapter.comingSoon)
          .map((chapter) => ({
            slug: piece.slug,
            chapter: chapter.slug,
          }))
      : [],
  )
}

function find(slug: string, chapterSlug: string) {
  const book = getPiece(slug)
  if (!book || book.type !== 'book') return undefined
  const index = book.chapters.findIndex((entry) => entry.slug === chapterSlug)
  if (index === -1 || book.chapters[index].comingSoon) return undefined
  return { book, index, chapter: book.chapters[index] }
}

function nearestPublished(chapters: Chapter[], from: number, step: 1 | -1) {
  for (let i = from + step; i >= 0 && i < chapters.length; i += step) {
    if (!chapters[i].comingSoon) return chapters[i]
  }
  return undefined
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, chapter: chapterSlug } = await params
  const found = find(slug, chapterSlug)
  if (!found) return {}
  return {
    title: `${found.chapter.title} | Based Buddy`,
    description: found.chapter.summary,
  }
}

export default async function Page({ params }: Props) {
  const { slug, chapter: chapterSlug } = await params
  const found = find(slug, chapterSlug)
  if (!found) notFound()

  const { book, index, chapter } = found
  const previous = nearestPublished(book.chapters, index, -1)
  const next = nearestPublished(book.chapters, index, 1)

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref={`/writing/${book.slug}`}
        backLabel={`Back to ${book.title}`}
        eyebrow={
          <>
            <span className="text-brand">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-dim">/</span>
            <span className="uppercase text-dim">Chapter</span>
          </>
        }
        title={chapter.title}
      />
      <div className="mt-12 md:mt-14">
        <Body blocks={chapter.body} />
      </div>
      <Pager
        previous={
          previous
            ? {
                href: `/writing/${book.slug}/${previous.slug}`,
                label: 'Previous Chapter',
                title: previous.title,
              }
            : undefined
        }
        next={
          next
            ? {
                href: `/writing/${book.slug}/${next.slug}`,
                label: 'Next Chapter',
                title: next.title,
              }
            : undefined
        }
      />
    </article>
  )
}
