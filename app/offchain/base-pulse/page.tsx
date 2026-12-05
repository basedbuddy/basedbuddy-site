import type { Metadata } from 'next'
import { PulseApp } from '@/components/pulse/pulse-app'
import { PulseCredits } from '@/components/pulse/credits'
import { PieceHeader } from '@/components/site/piece-header'
import { getPulse } from '@/lib/pulse/server'
import { parseView, PULSE_PATH } from '@/lib/pulse/shared'

export const maxDuration = 60

const title = 'Base Pulse | Based Buddy'
const description = 'Live Base stats, up or down, with no spin. Pick the numbers you care about and share them.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: PULSE_PATH },
  twitter: { card: 'summary_large_image', title, description, creator: '@Based_Buddy' },
}

type Props = { searchParams: Promise<{ m?: string | string[]; r?: string | string[] }> }

export default async function Page({ searchParams }: Props) {
  const [{ sources: _sources, ...pulse }, params] = await Promise.all([getPulse(), searchParams])
  const { selection, range } = parseView(params)

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <div className="max-w-7xl">
        <PieceHeader
          backHref="/offchain"
          backLabel="Back to Offchain"
          eyebrow={<span className="text-brand">TOOL</span>}
          title="Base Pulse"
          summary="Live Base stats, up or down, with no spin 🟦"
        />

        <PulseApp initial={pulse} initialSelection={selection} initialRange={range} />

        <PulseCredits agenteconomy={pulse.agenteconomyEnabled} />
      </div>
    </article>
  )
}
