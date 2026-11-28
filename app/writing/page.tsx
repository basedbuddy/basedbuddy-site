import type { Metadata } from 'next'
import { SectionHeader } from '@/components/site/section-header'
import {
  WritingLibrary,
  type LibraryItem,
} from '@/components/site/writing-library'
import { pieces, sections } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Writing | Based Buddy',
  description: sections.writing.description,
}

export default function Page() {
  const items: LibraryItem[] = pieces.map((piece) => ({
    slug: piece.slug,
    type: piece.type,
    title: piece.title,
    summary: piece.summary,
    date: piece.date,
    chapterCount: piece.type === 'book' ? piece.chapters.length : undefined,
  }))

  return (
    <>
      <SectionHeader section={sections.writing} />
      <div className="px-6 pb-16 md:px-10 md:pb-24">
        <WritingLibrary items={items} />
      </div>
    </>
  )
}
