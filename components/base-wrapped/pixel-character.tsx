import { CELL_PX, GRID_CELLS, PIXEL_ART } from '@/lib/base-wrapped/pixel-art'
import type { Tier } from '@/lib/base-wrapped/tiers'

/**
 * Inline styles only, so the same markup renders in the browser and in next/og.
 * `cell` defaults to the 12px grid (336 by 336); pass a smaller cell to scale it down.
 */
export function PixelCharacter({
  tier,
  cell = CELL_PX,
  label,
}: {
  tier: Tier
  cell?: number
  label?: string
}) {
  const size = GRID_CELLS * cell

  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        position: 'relative',
        display: 'flex',
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      {PIXEL_ART[tier].map(([x0, y0, x1, y1, color], i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            display: 'flex',
            left: x0 * cell,
            top: y0 * cell,
            width: (x1 - x0 + 1) * cell,
            height: (y1 - y0 + 1) * cell,
            background: color,
          }}
        />
      ))}
    </div>
  )
}
