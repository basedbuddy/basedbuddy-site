import type { Metadata } from 'next'
import { CardGrid } from '@/components/site/card'
import { SectionHeader } from '@/components/site/section-header'
import { onchainCards, sections } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Onchain | Based Buddy',
  description: sections.onchain.description,
}

export default function Page() {
  return (
    <>
      <SectionHeader section={sections.onchain} />
      <div className="px-6 pb-16 md:px-10 md:pb-24">
        <CardGrid cards={onchainCards} />
      </div>
    </>
  )
}
