import type { Metadata } from 'next'
import { LifeStory } from '@/components/site/life-story'
import { SectionHeader } from '@/components/site/section-header'
import {
  lifeChapters,
  lifeFollow,
  lifeOpener,
  sections,
} from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Life | Based Buddy',
  description: sections.life.description,
}

export default function Page() {
  return (
    <>
      <SectionHeader
        section={sections.life}
        aside={lifeOpener}
        tightDescription
      />
      <div className="px-6 pb-16 md:px-10 md:pb-24">
        <LifeStory
          chapters={lifeChapters}
          follow={lifeFollow}
        />
      </div>
    </>
  )
}
