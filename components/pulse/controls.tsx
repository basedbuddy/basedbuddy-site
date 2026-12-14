'use client'

import { Check } from 'lucide-react'
import { CARD_LIMIT, RANGES, SECTIONS, tweetUrl, type Metric, type Range } from '@/lib/pulse/shared'
import { cn } from '@/lib/utils'

const smallButton =
  'inline-flex h-9 items-center justify-center border border-line px-3 font-mono text-xs uppercase tracking-[0.12em] text-dim transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand'

export function Controls({
  metrics,
  selection,
  range,
  cardCount,
  version,
  onToggle,
  onRange,
  onSelectAll,
  onReset,
}: {
  metrics: Metric[]
  selection: string[]
  range: Range
  cardCount: number
  version: string | null
  onToggle: (id: string) => void
  onRange: (range: Range) => void
  onSelectAll: () => void
  onReset: () => void
}) {
  const chosen = new Set(selection)
  const groups = SECTIONS.map((section) => ({
    ...section,
    metrics: metrics.filter((metric) => metric.section === section.id),
  })).filter((group) => group.metrics.length > 0)

  return (
    <section aria-label="Choose metrics" className="mt-12 border border-line bg-panel md:mt-14">
      <div className="flex flex-col gap-4 border-b border-line p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex items-center gap-3">
          <span id="range-label" className="font-mono text-[10px] tracking-[0.16em] text-dim">
            RANGE
          </span>
          <div role="group" aria-labelledby="range-label" className="flex border border-line">
            {RANGES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={range === option}
                onClick={() => onRange(option)}
                className={cn(
                  'h-9 min-w-14 px-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:-outline-offset-2 focus-visible:outline-brand',
                  range === option ? 'bg-brand text-white' : 'text-dim hover:text-fg',
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onSelectAll} className={smallButton}>
            Select all
          </button>
          <button type="button" onClick={onReset} className={smallButton}>
            Reset
          </button>
          <a
            href={tweetUrl(selection, range, version)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center gap-2 bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand/85 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Share to X
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-5 p-4 md:p-5">
        {groups.map((group) => (
          <div key={group.id} className="flex flex-col gap-2.5 lg:flex-row lg:items-baseline lg:gap-6">
            <h3 className="w-40 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.metrics.map((metric) => {
                const on = chosen.has(metric.id)
                return (
                  <li key={metric.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => onToggle(metric.id)}
                      className={cn(
                        'inline-flex h-8 items-center gap-1.5 border px-3 text-sm transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand',
                        on
                          ? 'border-brand bg-brand/15 text-fg'
                          : 'border-line text-dim hover:border-dim hover:text-fg',
                      )}
                    >
                      {on && <Check aria-hidden="true" className="size-3.5 text-brand" />}
                      {metric.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <p role="status" className="border-t border-line px-4 py-3 text-xs leading-relaxed text-dim md:px-5">
        {`${selection.length} selected.`}
        {selection.length > CARD_LIMIT &&
          ` The share card shows the first ${CARD_LIMIT} by section order.`}
        {cardCount < Math.min(selection.length, CARD_LIMIT) &&
          ' Metrics that are unavailable right now are left off the card.'}
      </p>
    </section>
  )
}
