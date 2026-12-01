'use client'

import { ArrowRight } from 'lucide-react'
import { useDailyCountdown } from '@/lib/base-iq/client'
import { formatCountdown, formatScore, type Mode } from '@/lib/base-iq/rules'
import type { MePayload } from '@/lib/base-iq/types'
import { cn } from '@/lib/utils'

const tile =
  'group flex min-h-48 flex-col justify-between border border-line bg-panel p-6 text-left transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand focus-visible:border-brand disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8'

export function ModePicker({
  me,
  starting,
  onStart,
}: {
  me: MePayload | undefined
  starting: Mode | null
  onStart: (mode: Mode) => void
}) {
  const countdown = useDailyCountdown()
  const played = Boolean(me?.dailyPlayedToday)
  const resumingDaily = me?.activeRound?.mode === 'daily'
  const busy = starting !== null || !me

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <button
        type="button"
        onClick={() => onStart('daily')}
        disabled={busy || played}
        aria-label={
          played
            ? `Daily Challenge played today. Score ${me?.dailyScore ?? 0}`
            : 'Start the Daily Challenge'
        }
        className={cn(tile, played && 'disabled:opacity-100')}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="border border-line px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-dim">
            10 QUESTIONS
          </span>
          {!played && (
            <ArrowRight
              aria-hidden="true"
              className="size-5 text-fg transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
            />
          )}
        </div>
        <div>
          <p className="text-3xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-4xl">
            {starting === 'daily'
              ? 'Loading'
              : resumingDaily
                ? 'Resume Daily'
                : 'Daily Challenge'}
          </p>
          {played ? (
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-dim">
              <span className="text-brand">Played today</span>
              <span>{` Score ${formatScore(me?.dailyScore ?? 0)}`}</span>
              <span className="mt-1 block">
                {countdown === null ? '\u00a0' : `Next in ${formatCountdown(countdown)}`}
              </span>
            </p>
          ) : (
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-dim">
              Same questions for everyone. Resets in{' '}
              <span className="tabular-nums text-fg">
                {countdown === null ? '00:00:00' : formatCountdown(countdown)}
              </span>
            </p>
          )}
        </div>
      </button>

      <button
        type="button"
        onClick={() => onStart('normal')}
        disabled={busy}
        className={cn(tile, 'border-brand/60')}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="border border-line px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-dim">
            3 LIVES
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-5 text-fg transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
          />
        </div>
        <div>
          <p className="text-3xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-4xl">
            {starting === 'normal' ? 'Loading' : 'Play Base IQ'}
          </p>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-dim">
            Climb from Base Rookie to Based. Faster answers score more.
          </p>
        </div>
      </button>
    </div>
  )
}
