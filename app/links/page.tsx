import type { Metadata } from 'next'
import { LinksTable } from '@/components/site/links-table'
import { SectionHeader } from '@/components/site/section-header'
import { sections } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Links | Based Buddy',
  description: sections.links.description,
}

export default function Page() {
  return (
    <>
      <SectionHeader section={sections.links} />
      <div className="px-6 pb-16 md:px-10 md:pb-24">
        <LinksTable />
      </div>
    </>
  )
}
