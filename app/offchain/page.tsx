import type { Metadata } from 'next'
import { CardGrid } from '@/components/site/card'
import { SectionHeader } from '@/components/site/section-header'
import {
  offchainItems,
  offchainPlaceholders,
  sections,
  type CardData,
} from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Offchain | Based Buddy',
  description: sections.offchain.description,
}

export default function Page() {
  const itemCards: CardData[] = offchainItems.map((item) => ({
    tag: item.tag,
    title: item.title,
    description: item.description,
    href: `/offchain/${item.slug}`,
  }))

  return (
    <>
      <SectionHeader section={sections.offchain} />
      <div className="px-6 pb-16 md:px-10 md:pb-24">
        <CardGrid cards={[...itemCards, ...offchainPlaceholders]} />
      </div>
    </>
  )
}
