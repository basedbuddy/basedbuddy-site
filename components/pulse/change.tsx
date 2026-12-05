import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { direction, formatPercent, type Direction } from '@/lib/pulse/shared'
import { cn } from '@/lib/utils'

const tone: Record<Direction, string> = {
  up: 'text-up',
  down: 'text-down',
  flat: 'text-dim',
  none: 'text-dim',
}

const words: Record<Direction, string> = {
  up: 'Up',
  down: 'Down',
  flat: 'No change',
  none: 'Change not available',
}

function Arrow({ dir, className }: { dir: Direction; className?: string }) {
  const Icon = dir === 'up' ? ArrowUpRight : dir === 'down' ? ArrowDownRight : Minus
  return <Icon aria-hidden="true" className={className} />
}

export function ChangeBadge({ change, caption }: { change: number | null; caption: string }) {
  const dir = direction(change)
  const text = formatPercent(change)
  return (
    <div className="flex flex-col items-end gap-1">
      <span
        className={cn(
          'inline-flex items-center gap-1 border px-2 py-1 font-mono text-sm font-medium tabular-nums',
          dir === 'up' && 'border-up/40 bg-up/10',
          dir === 'down' && 'border-down/40 bg-down/10',
          (dir === 'flat' || dir === 'none') && 'border-line bg-ink',
          tone[dir],
        )}
      >
        <Arrow dir={dir} className="size-3.5" />
        <span className="sr-only">{`${words[dir]}${dir === 'none' ? '' : ` ${text}`} ${caption}`}</span>
        <span aria-hidden="true">{text}</span>
      </span>
      <span aria-hidden="true" className="font-mono text-[10px] tracking-[0.12em] text-dim">
        {caption}
      </span>
    </div>
  )
}

/** Inline change used in tables: arrow, sign and color together. */
export function ChangeText({ change }: { change: number | null }) {
  const dir = direction(change)
  return (
    <span className={cn('inline-flex items-center justify-end gap-1 tabular-nums', tone[dir])}>
      <Arrow dir={dir} className="size-3.5 shrink-0" />
      {formatPercent(change)}
    </span>
  )
}

const stroke: Record<Direction, string> = {
  up: 'stroke-up',
  down: 'stroke-down',
  flat: 'stroke-dim',
  none: 'stroke-dim',
}

export function Sparkline({
  values,
  change,
  days,
  emptyLabel = 'No history from source',
}: {
  values: number[]
  change: number | null
  days: number
  emptyLabel?: string
}) {
  if (values.length < 2) {
    return (
      <div className="flex h-12 items-center border-t border-dashed border-line">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">{emptyLabel}</span>
      </div>
    )
  }
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const points = values
    .map((value, i) => `${((i / (values.length - 1)) * 100).toFixed(2)},${(30 - ((value - min) / span) * 28).toFixed(2)}`)
    .join(' ')
  return (
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className="h-12 w-full"
      role="img"
      aria-label={`Trend over the last ${values.length} of ${days} days`}
    >
      <polyline
        points={points}
        fill="none"
        className={stroke[direction(change)]}
        strokeWidth="1.5"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
