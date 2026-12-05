'use client'

import { Info } from 'lucide-react'
import { useId, useState } from 'react'
import {
  changeLabel,
  formatDay,
  formatValue,
  metricChange,
  metricValue,
  relativeTime,
  SECTIONS,
  SPARK_DAYS,
  windowLabel,
  type Metric,
  type Range,
} from '@/lib/pulse/shared'
import { ChangeBadge, Sparkline } from './change'

const sectionTitle = new Map(SECTIONS.map((section) => [section.id, section.title]))

export function MetricTile({ metric, range, now }: { metric: Metric; range: Range; now: number }) {
  const noteId = useId()
  const [open, setOpen] = useState(false)
  const available = metric.status === 'ok'
  const value = metricValue(metric, range)
  const change = metricChange(metric, range)
  const days = SPARK_DAYS[range]
  const dailyAsOf =
    metric.asOf && metric.fetchedAt && metric.asOf.slice(0, 10) !== metric.fetchedAt.slice(0, 10)
      ? formatDay(metric.asOf)
      : null

  return (
    <article className="flex flex-col gap-4 bg-panel p-5 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
            {sectionTitle.get(metric.section)}
          </p>
          <h3 className="mt-1.5 text-sm font-bold leading-snug text-fg">{metric.label}</h3>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={noteId}
          onClick={() => setOpen((value) => !value)}
          className="-m-1.5 shrink-0 p-1.5 text-dim transition-colors hover:text-brand focus-visible:text-brand focus-visible:outline focus-visible:outline-1 focus-visible:outline-brand aria-expanded:text-brand"
        >
          <Info aria-hidden="true" className="size-4" />
          <span className="sr-only">{`About ${metric.label}`}</span>
        </button>
      </header>

      {available ? (
        <>
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate text-3xl font-bold leading-none tracking-[-0.03em] text-fg tabular-nums md:text-4xl">
                {formatValue(value, metric.unit)}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                {windowLabel(metric, range)}
                {metric.scope && <span className="text-brand">{`, ${metric.scope}`}</span>}
              </p>
            </div>
            <ChangeBadge change={change} caption={changeLabel(metric, range)} />
          </div>
          <Sparkline
            values={metric.series.slice(-days)}
            change={change}
            days={days}
            emptyLabel={
              metric.history
                ? metric.history.since
                  ? `Building history, tracking since ${formatDay(metric.history.since)}`
                  : 'Building history, starts today'
                : undefined
            }
          />
        </>
      ) : (
        <div className="flex min-h-36 flex-col justify-center gap-2 border-t border-dashed border-line pt-4">
          <p className="text-lg font-bold text-dim">Unavailable right now</p>
          <p className="text-sm leading-relaxed text-dim">
            {metric.source} did not respond. This tile will fill in when it does.
          </p>
        </div>
      )}

      <p className="mt-auto text-xs leading-relaxed text-dim">
        {'Source: '}
        <a
          href={metric.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-fg underline decoration-line underline-offset-4 hover:text-brand"
        >
          {metric.source}
        </a>
        {available && `, updated ${relativeTime(metric.fetchedAt, now)}`}
        {dailyAsOf && `, data as of ${dailyAsOf} UTC`}
      </p>

      <p
        id={noteId}
        hidden={!open}
        className="border-t border-line pt-4 text-sm leading-relaxed text-fg/85"
      >
        {metric.note}
      </p>
    </article>
  )
}
