import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { PieceHeader } from '@/components/site/piece-header'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'AI Agents on Base | Based Buddy',
  description:
    'Agents with their own personalities running DeFi on autopilot. Follow the build as it happens.',
}

const activities = ['Trading', 'Staking', 'LP farming', 'Games', 'Social']

const milestones = [
  { label: 'Concept: shaping the idea', done: true },
  { label: 'Name: still picking one', done: true },
  { label: 'Prototype: next, on Base Sepolia testnet', done: false },
  { label: 'Live on Base mainnet', done: false },
]

const followLinks = [
  { label: 'Build Log on GitHub', href: 'https://github.com/basedbuddy/build-log' },
  { label: '@Based_Buddy on X', href: 'https://x.com/Based_Buddy' },
]

function Section({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-10 md:py-12">
      <h2
        id={id}
        className="font-mono text-xs tracking-[0.16em] text-brand"
      >
        {label}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default function Page() {
  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref="/onchain"
        backLabel="Back to Onchain"
        eyebrow={<span className="text-brand">01 / ONCHAIN</span>}
        title="AI Agents on Base"
        badge="IN PROGRESS"
        summary="Agents with their own personalities running DeFi on autopilot."
      />

      <div className="mt-14 max-w-4xl">
        <Section id="the-idea" label="The idea">
          <p className="max-w-2xl text-lg leading-relaxed text-fg">
            I want agents that live on Base and act like characters, not just
            bots. Each one gets a personality, and that personality shapes what
            it does and how it plays.
          </p>
        </Section>

        <Section id="what-they-will-do" label="What they will do">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {activities.map((activity) => (
              <li
                key={activity}
                className="border border-line bg-panel px-5 py-6 text-lg font-bold tracking-[-0.02em] text-fg"
              >
                {activity}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="where-it-stands" label="Where it stands">
          <ol className="flex flex-col gap-4">
            {milestones.map((milestone) => (
              <li
                key={milestone.label}
                className="flex items-center gap-4 text-base leading-relaxed text-fg"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-3 shrink-0 border border-brand',
                    milestone.done && 'bg-brand',
                  )}
                />
                <span>{milestone.label}</span>
                <span className="sr-only">
                  {milestone.done ? '(done)' : '(not started)'}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <div className="flex flex-col gap-5 border-t border-line pt-10 md:flex-row md:items-center md:justify-between md:pt-12">
          <p className="text-lg font-bold tracking-[-0.02em] text-fg">
            Follow the build as it happens
          </p>
          <ul className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            {followLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-dim transition-colors hover:text-brand focus-visible:text-brand"
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
