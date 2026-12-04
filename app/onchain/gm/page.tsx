import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import { GmApp } from '@/components/gm/gm-app'
import { PieceHeader } from '@/components/site/piece-header'
import {
  BUDDY_GM_ADDRESS,
  BUDDY_GM_BADGE_ADDRESS,
  basescanAddressUrl,
} from '@/lib/gm-config'

const description =
  'One GM a day. Build your streak. Earn badges that stay in your wallet forever.'

export const metadata: Metadata = {
  title: 'Buddy GM | Based Buddy',
  description,
  openGraph: { title: 'Buddy GM | Based Buddy', description, url: '/onchain/gm' },
  twitter: { card: 'summary_large_image', title: 'Buddy GM | Based Buddy', description },
}

const contracts = [
  { label: 'BuddyGM on Basescan', address: BUDDY_GM_ADDRESS },
  { label: 'BuddyGMBadge on Basescan', address: BUDDY_GM_BADGE_ADDRESS },
]

export default function Page() {
  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <div className="max-w-5xl">
        <GmApp
          header={
            <PieceHeader
              backHref="/onchain"
              backLabel="Back to Onchain"
              eyebrow={<span className="text-brand">01 / ONCHAIN</span>}
              title="Buddy GM"
              summary={description}
            />
          }
        />

        <footer className="mt-20 flex flex-col gap-4 border-t border-line pt-8 md:mt-24 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {contracts.map((contract) => (
              <li key={contract.address}>
                <a
                  href={basescanAddressUrl(contract.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.1em] text-dim transition-colors hover:text-brand"
                >
                  {contract.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-dim">GM costs a tiny amount of Base gas.</p>
        </footer>
      </div>
    </article>
  )
}
