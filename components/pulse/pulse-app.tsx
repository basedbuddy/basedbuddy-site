'use client'

import { useEffect, useState } from 'react'
import useSWR from 'swr'
import {
  cardMetrics,
  dataVersion,
  DEFAULT_SELECTION,
  PULSE_PATH,
  sortByCatalog,
  viewQuery,
  type PulseData,
  type Range,
} from '@/lib/pulse/shared'
import { Controls } from './controls'
import { MetricTile } from './metric-tile'
import { PulseTablesView } from './tables'

type ClientPulse = Omit<PulseData, 'sources'>

const fetcher = async (url: string): Promise<ClientPulse> => {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Pulse request failed: ${response.status}`)
  return response.json()
}

function useNow(start: string) {
  const [now, setNow] = useState(() => new Date(start).getTime())
  useEffect(() => {
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(timer)
  }, [])
  return now
}

export function PulseApp({
  initial,
  initialSelection,
  initialRange,
}: {
  initial: ClientPulse
  initialSelection: string[]
  initialRange: Range
}) {
  const { data } = useSWR('/api/pulse', fetcher, {
    fallbackData: initial,
    refreshInterval: 5 * 60_000,
    revalidateOnFocus: false,
    revalidateOnMount: false,
  })
  const pulse = data ?? initial
  const now = useNow(initial.generatedAt)
  const [view, setView] = useState({ selection: initialSelection, range: initialRange, touched: false })
  const { range } = view

  const available = new Set(pulse.metrics.map((metric) => metric.id))
  const visibleSelection = view.selection.filter((id) => available.has(id))
  const tiles = pulse.metrics.filter((metric) => visibleSelection.includes(metric.id))
  const cardCount = cardMetrics(pulse.metrics, visibleSelection, range).length

  useEffect(() => {
    if (!view.touched) return
    window.history.replaceState(null, '', `${PULSE_PATH}?${viewQuery(view.selection, view.range)}`)
  }, [view])

  const change = (next: (current: typeof view) => { selection?: string[]; range?: Range }) =>
    setView((current) => {
      const patch = next(current)
      return {
        selection: patch.selection ? sortByCatalog(patch.selection) : current.selection,
        range: patch.range ?? current.range,
        touched: true,
      }
    })

  return (
    <>
      <Controls
        metrics={pulse.metrics}
        selection={visibleSelection}
        range={range}
        cardCount={cardCount}
        version={dataVersion(pulse.generatedAt)}
        onToggle={(id) =>
          change((current) => ({
            selection: current.selection.includes(id)
              ? current.selection.filter((x) => x !== id)
              : [...current.selection, id],
          }))
        }
        onRange={(next) => change(() => ({ range: next }))}
        onSelectAll={() => change(() => ({ selection: pulse.metrics.map((metric) => metric.id) }))}
        onReset={() => change(() => ({ selection: DEFAULT_SELECTION, range: '24h' }))}
      />

      <section aria-label="Selected metrics" className="mt-6">
        {tiles.length > 0 ? (
          <div className="grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
            {tiles.map((metric) => (
              <MetricTile key={metric.id} metric={metric} range={range} now={now} />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-line px-6 py-16 text-center">
            <p className="text-lg font-bold text-fg">No metrics picked</p>
            <p className="mt-2 text-sm text-dim">Pick a metric above, or press Reset for the default view.</p>
          </div>
        )}
      </section>

      <PulseTablesView tables={pulse.tables} now={now} />
    </>
  )
}
