import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { PieceHeader } from '@/components/site/piece-header'
import { Body } from '@/components/site/rich-text'
import type { Block } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Where Stocks Meet Agents on Base | Based Buddy',
  description:
    'Tokenized stocks and AI agents are colliding on Base. Here is how the pieces fit.',
}

const imageDir = '/images/where-stocks-meet-agents'

type Figure = { src: string; alt: string; width: number; height: number }

const sections: { id: string; blocks: Block[]; figure?: Figure }[] = [
  {
    id: 'intro',
    blocks: [
      {
        type: 'p',
        content:
          "Base has a plan, and it fits in three words: trading, payments, agents. @jessepollak said Base's priorities for the rest of 2026 center on trading, payments, and AI agents. Two of those are colliding right now, and I'm building agents on Base myself, so I'm watching it up close.",
      },
    ],
  },
  {
    id: 'stocks-on-base',
    blocks: [
      { type: 'h2', content: 'Stocks on Base' },
      {
        type: 'p',
        content:
          'Tokenized stocks went live on Base on August 24 through @Coinbase, built on the B20 standard. Each token is a direct 1:1 claim on a real share held by a regulated custodian. You can hold it in your own self-custody wallet, trade it on @aeroxyz, or use it as collateral on @aave.',
      },
      {
        type: 'p',
        content:
          "Coinbase had ten stocks issued on Base by September 4, and the catalog keeps growing. One directory now counts 431 stocks on Base against 194 on Robinhood Chain. Three months in, Coinbase's tokenized stocks held 34% of weekly spot volume in the sector and ranked second by DEX volume at 26.7%.",
      },
    ],
  },
  {
    id: 'stocks-that-work',
    blocks: [
      { type: 'h2', content: 'Stocks that work' },
      {
        type: 'p',
        content:
          "This is where it gets interesting. @aave V4 on Base lets eligible users borrow USDC against seven Coinbase tokenized stocks, with Chainlink providing the pricing and a 21 million USDC cap on the market. Your shares aren't sitting in a brokerage account anymore. They're collateral, and they're live around the clock.",
      },
      {
        type: 'p',
        content: "That isn't a stock app. That's a new kind of market.",
      },
    ],
    figure: {
      src: `${imageDir}/stocks-that-work.png`,
      alt: 'Flow from stock token to collateral on Aave to USDC borrowed',
      width: 1600,
      height: 900,
    },
  },
  {
    id: 'agents-that-pay',
    blocks: [
      { type: 'h2', content: 'Agents that pay' },
      {
        type: 'p',
        content:
          'Now the other half. x402, the payment protocol built for AI agents, passed 100 million transactions on Base in nine months. Some of that early growth came from a memecoin experiment, but the trajectory since has moved toward utility. Chainalysis calls Base "the most popular blockchain for agentic commerce."',
      },
    ],
    figure: {
      src: `${imageDir}/agents-that-pay.png`,
      alt: '100M x402 transactions on Base in nine months',
      width: 1600,
      height: 900,
    },
  },
  {
    id: 'where-they-meet',
    blocks: [
      { type: 'h2', content: 'Where they meet' },
      {
        type: 'p',
        content:
          "@base's own announcement says agents are becoming paying customers, and calls tokenized stocks a new primitive for the agentic economy. Projects like @virtuals_io and @treasures_io are already bringing tokenized assets into agent trading systems.",
      },
      {
        type: 'p',
        content:
          "Put the pieces together. Assets that trade at any hour, can be borrowed against, and settle onchain are exactly what an agent can use. An agent can't open a brokerage account. It can hold a wallet, pay with x402, and act on Base.",
      },
    ],
    figure: {
      src: `${imageDir}/hold-borrow-agent.png`,
      alt: 'Hold it. Borrow against it. Hand it to an agent.',
      width: 1600,
      height: 900,
    },
  },
  {
    id: 'why-im-building-here',
    blocks: [
      { type: 'h2', content: "Why I'm building here" },
      {
        type: 'p',
        content:
          "That's the whole story for me. On Base, stocks stop being something you just hold. You can borrow against them, trade them at any hour, and hand them to an agent. The rails for it are already live, and that's why I'm building here.",
      },
      {
        type: 'p',
        content:
          'Which would you hand to an agent first, trading or payments?',
      },
      { type: 'p', content: 'All Roads Lead to Base' },
    ],
  },
]

function ArticleImage({
  figure,
  priority,
}: {
  figure: Figure
  priority?: boolean
}) {
  return (
    <Image
      src={figure.src}
      alt={figure.alt}
      width={figure.width}
      height={figure.height}
      priority={priority}
      sizes="(min-width: 1024px) 896px, 100vw"
      className="h-auto w-full rounded-xl border border-line"
    />
  )
}

export default function Page() {
  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref="/writing"
        backLabel="Back to Writing"
        eyebrow={<span className="text-brand">03 / WRITING</span>}
        title="Where Stocks Meet Agents on Base"
        badge="ARTICLE"
        summary="Dec 2, 2026"
      />

      <div className="mt-12 max-w-4xl md:mt-14">
        <ArticleImage
          priority
          figure={{
            src: `${imageDir}/banner.png`,
            alt: 'Where Stocks Meet Agents banner',
            width: 1500,
            height: 600,
          }}
        />

        {sections.map((section, index) => (
          <section
            key={section.id}
            aria-label={index === 0 ? 'Introduction' : undefined}
            className={
              index === 0
                ? 'pt-10 pb-10 md:pt-12 md:pb-12'
                : 'border-t border-line py-10 md:py-12'
            }
          >
            <Body blocks={section.blocks} />
            {section.figure && (
              <div className="mt-10">
                <ArticleImage figure={section.figure} />
              </div>
            )}
          </section>
        ))}

        <div className="border-t border-line pt-10 md:pt-12">
          <a
            href="https://x.com/Based_Buddy/status/2128286967599378703"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-lg font-bold tracking-[-0.02em] text-fg transition-colors hover:text-brand focus-visible:text-brand"
          >
            Read it on X
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  )
}
