import type { Metadata } from 'next'
import { BaseIqApp } from '@/components/base-iq/base-iq-app'
import { WarmingUp } from '@/components/base-iq/warming-up'
import { PieceHeader } from '@/components/site/piece-header'
import { isBaseIqConfigured } from '@/lib/base-iq/server/supabase'

export const metadata: Metadata = {
  title: 'Base IQ | Based Buddy',
  description:
    'How well do you really know Base? Play the Base IQ trivia game and the Daily Challenge, then climb the leaderboard.',
}

type Props = { searchParams: Promise<{ signin?: string }> }

export default async function Page({ searchParams }: Props) {
  const { signin } = await searchParams

  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref="/offchain"
        backLabel="Back to Offchain"
        eyebrow={<span className="text-brand">GAME</span>}
        title="Base IQ"
        summary="How well do you really know Base? 🟦"
      />

      {isBaseIqConfigured() ? (
        <BaseIqApp signinFailed={signin === 'failed'} />
      ) : (
        <WarmingUp />
      )}

      <p className="mt-16 font-mono text-xs tracking-[0.16em] text-dim">
        All Roads Lead to Base 🟦
      </p>
    </article>
  )
}
