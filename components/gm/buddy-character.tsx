import type { Tier } from '@/lib/gm-config'

type Pixel = [x: number, y: number, w: number, h: number, fill: string]

const VIEW_X = -1
const VIEW_Y = -3
const VIEW_W = 22
const VIEW_H = 25

function pixels(tier: Tier): Pixel[] {
  const p: Pixel[] = [
    [2, 4, 16, 14, '#0052ff'],
    [2, 4, 16, 1, '#4d8aff'],
    [2, 4, 1, 14, '#4d8aff'],
    [2, 17, 16, 1, '#003bb3'],
  ]

  if (tier >= 3) {
    p.push(
      [5, 8, 5, 3, '#0b1020'],
      [11, 8, 5, 3, '#0b1020'],
      [10, 9, 1, 1, '#0b1020'],
      [6, 8, 2, 1, '#4d8aff'],
      [12, 8, 2, 1, '#4d8aff'],
    )
  } else {
    p.push(
      [6, 8, 3, 3, '#ffffff'],
      [12, 8, 3, 3, '#ffffff'],
      [7, 9, 2, 2, '#0b1020'],
      [13, 9, 2, 2, '#0b1020'],
    )
  }

  p.push([7, 12, 1, 1, '#ffffff'], [13, 12, 1, 1, '#ffffff'], [8, 13, 5, 1, '#ffffff'])

  if (tier === 1) {
    p.push(
      [9, 2, 2, 2, '#0052ff'],
      [10, 1, 1, 1, '#0052ff'],
      [5, 12, 2, 1, '#ff8fb1'],
      [14, 12, 2, 1, '#ff8fb1'],
    )
  }

  if (tier >= 2) {
    p.push([3, 1, 14, 4, '#e8ecff'], [0, 4, 5, 1, '#e8ecff'], [3, 4, 14, 1, '#b8c4ee'])
  }

  if (tier >= 3) {
    p.push([1, 18, 18, 3, '#3a4f8f'], [1, 18, 18, 1, '#5a74c4'])
  }

  if (tier === 4) {
    p.push(
      [4, -1, 12, 2, '#f5c542'],
      [4, -2, 2, 1, '#f5c542'],
      [9, -2, 2, 1, '#f5c542'],
      [14, -2, 2, 1, '#f5c542'],
      [-1, 10, 3, 6, '#4d8aff'],
      [18, 10, 3, 6, '#4d8aff'],
      [6, 17, 8, 1, '#f5c542'],
    )
  }

  return p
}

/** Pixel Buddy on a 20 by 20 grid. Plain SVG so it also renders inside next/og. */
export function BuddyCharacter({
  tier,
  size = 160,
  className,
}: {
  tier: Tier
  /** Rendered width in px. Height follows the 22 by 25 viewBox. */
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={Math.round((size * VIEW_H) / VIEW_W)}
      viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {pixels(tier).map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  )
}
