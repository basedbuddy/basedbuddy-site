import type { Metadata } from 'next'
import {
  BasedLinksJump,
  BasedLinksSections,
} from '@/components/site/based-links'
import { SectionHeader } from '@/components/site/section-header'
import { basedLinks, sections } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Based Links | Based Buddy',
  description:
    'Trusted tools on Base I would point a friend to: wallets, bridges, DEXs, explorers, safety checks and builder resources.',
}

export default function Page() {
  return (
    <>
      <SectionHeader section={sections.basedLinks} />
      <BasedLinksJump categories={basedLinks} />
      <BasedLinksSections categories={basedLinks} />
    </>
  )
}
