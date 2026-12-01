import {
  DAILY_BASED_START,
  DAILY_LENGTH,
  NORMAL_BASED_START,
  NORMAL_BRO_START,
  type Mode,
  type TierName,
} from '@/lib/base-iq/rules'
import { cn } from '@/lib/utils'

/** Marker position from 0 to 1 for the current question index. */
function markerPosition(mode: Mode, index: number) {
  if (mode === 'daily') {
    if (index < DAILY_BASED_START) return (index / DAILY_BASED_START) * 0.5
    return 0.5 + ((index - DAILY_BASED_START) / (DAILY_LENGTH - DAILY_BASED_START)) * 0.5
  }
  const third = 1 / 3
  if (index < NORMAL_BRO_START) return (index / NORMAL_BRO_START) * third
  if (index < NORMAL_BASED_START) {
    return third + ((index - NORMAL_BRO_START) / (NORMAL_BASED_START - NORMAL_BRO_START)) * third
  }
  // Keeps creeping forward forever but never leaves the last section.
  const depth = index - NORMAL_BASED_START
  return 2 * third + third * 0.94 * (1 - 1 / (1 + depth / 6))
}

export function TierProgress({
  mode,
  index,
  tier,
}: {
  mode: Mode
  index: number
  tier: TierName
}) {
  const sections: TierName[] =
    mode === 'daily' ? ['Base Bro', 'Based'] : ['Base Rookie', 'Base Bro', 'Based']
  const position = markerPosition(mode, index)

  return (
    <div aria-label={`Tier: ${tier}`} role="img">
      <div className="relative">
        <div className="flex gap-1">
          {sections.map((name) => (
            <div
              key={name}
              className={cn(
                'h-1.5 flex-1 transition-colors duration-500',
                name === tier ? 'bg-brand' : 'bg-line',
              )}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 border-2 border-ink bg-fg transition-[left] duration-700 ease-out"
          style={{ left: `${position * 100}%` }}
        />
      </div>
      <div className="mt-2 flex gap-1">
        {sections.map((name) => (
          <span
            key={name}
            className={cn(
              'flex-1 font-mono text-[10px] uppercase tracking-[0.14em]',
              name === tier ? 'text-brand' : 'text-dim',
            )}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
