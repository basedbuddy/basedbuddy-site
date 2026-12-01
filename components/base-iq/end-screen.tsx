'use client'

import { useEffect } from 'react'
import { BrandIcon } from '@/components/site/brand-icons'
import { useDailyCountdown } from '@/lib/base-iq/client'
import { BASE_IQ_PATH, cardPath, shareUrl } from '@/lib/base-iq/paths'
import {
  START_LIVES,
  formatCountdown,
  formatScore,
  formatSeconds,
  type Mode,
} from '@/lib/base-iq/rules'
import type { FinalResult } from '@/lib/base-iq/types'
import { cn } from '@/lib/utils'

function tweetUrl(mode: Mode, final: FinalResult, roundId: string) {
  const text =
    mode === 'daily'
      ? `I scored ${final.score} on today's Base IQ Daily Challenge on @Based_Buddy 🟦\n\nCan you beat me?`
      : `I scored ${final.score} Base IQ and reached ${final.tierReached} on @Based_Buddy's Base IQ 🟦\n\nCan you beat me?`
  const params = new URLSearchParams({ text, url: shareUrl(roundId) })
  return `https://twitter.com/intent/tweet?${params.toString()}`
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line pt-4">
      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">{label}</dt>
      <dd className="mt-2 text-2xl font-bold tracking-[-0.02em] text-fg md:text-3xl">{value}</dd>
    </div>
  )
}

export function EndScreen({
  mode,
  roundId,
  final,
  starting,
  onPlayAgain,
  onExit,
}: {
  mode: Mode
  roundId: string
  final: FinalResult
  starting: boolean
  onPlayAgain: () => void
  onExit: () => void
}) {
  const countdown = useDailyCountdown()
  const isDaily = mode === 'daily'

  // Warm the card image and share page caches before X's crawler asks for them.
  useEffect(() => {
    const card = new Image()
    card.decoding = 'async'
    card.src = cardPath(roundId)
    fetch(`${BASE_IQ_PATH}/share/${encodeURIComponent(roundId)}`, {
      credentials: 'omit',
    }).catch(() => {})
  }, [roundId])

  return (
    <div className="mx-auto w-full max-w-2xl animate-fade-in">
      <div className="border border-line bg-panel p-6 md:p-10">
        <p className="font-mono text-sm tracking-[0.1em]">
          <span className="text-brand">🟦</span>
          <span className="text-dim"> / </span>
          <span className="uppercase text-dim">
            {isDaily ? 'Daily Challenge' : 'Base IQ'}
          </span>
        </p>
        <h2 className="sr-only">Round complete</h2>
        <p className="mt-6 text-[clamp(4.5rem,18vw,9rem)] font-bold leading-[0.85] tracking-[-0.055em] text-fg tabular-nums">
          {formatScore(final.score)}
        </p>
        <p className="mt-6">
          <span className="inline-block bg-brand px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-white">
            {final.tierReached}
          </span>
        </p>

        <dl className="mt-10 grid grid-cols-3 gap-4">
          <Stat label="Avg time" value={formatSeconds(final.avgMs) || '0.0s'} />
          <Stat label="Rank" value={final.rank ? `#${final.rank}` : 'Unranked'} />
          <Stat label="Questions" value={String(final.questionsAnswered)} />
        </dl>

        {!isDaily && (
          <div className="mt-8 flex items-center gap-2" aria-label={`${final.livesLeft} lives left`}>
            {Array.from({ length: START_LIVES }, (_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={cn('text-xl', i >= final.livesLeft && 'opacity-20 grayscale')}
              >
                🟦
              </span>
            ))}
          </div>
        )}

        {isDaily && (
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-dim">
            Next Daily in{' '}
            <span className="tabular-nums text-fg">
              {countdown === null ? '00:00:00' : formatCountdown(countdown)}
            </span>
          </p>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={tweetUrl(mode, final, roundId)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-brand px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
          >
            <BrandIcon name="x" className="size-3.5" />
            Share on X
          </a>
          {!isDaily && (
            <button
              type="button"
              onClick={onPlayAgain}
              disabled={starting}
              className="inline-flex items-center border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors hover:border-brand hover:text-brand disabled:opacity-60"
            >
              {starting ? 'Loading' : 'Play Again'}
            </button>
          )}
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center px-2 py-3 font-mono text-xs uppercase tracking-[0.14em] text-dim transition-colors hover:text-fg"
          >
            Back to Base IQ
          </button>
        </div>
      </div>
    </div>
  )
}
