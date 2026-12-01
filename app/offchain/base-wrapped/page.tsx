import type { Metadata } from 'next'
import { BaseWrappedApp } from '@/components/base-wrapped/base-wrapped-app'
import { PieceHeader } from '@/components/site/piece-header'

export const metadata: Metadata = {
  title: 'Base Wrapped | Based Buddy',
  description:
    'Paste any Base wallet and see its year on Base: transactions, active days, streaks, top apps and your tier.',
}

export default function Page() {
  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref="/offchain"
        backLabel="Back to Offchain"
        eyebrow={<span className="text-brand">TOOL</span>}
        title="Base Wrapped"
        summary="Paste any Base wallet and see its year on Base 🟦"
      />

      <BaseWrappedApp />

      <p className="mt-16 font-mono text-xs tracking-[0.16em] text-dim">
        Base Wrapped uses public onchain data only.
      </p>
    </article>
  )
}
