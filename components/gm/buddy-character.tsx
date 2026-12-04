import type { Tier } from '@/lib/gm-config'

type Pixel = [x: number, y: number, w: number, h: number, fill: string]

const c = {
  body: '#0052ff',
  light: '#4d8aff',
  shadow: '#003bb3',
  white: '#ffffff',
  ink: '#0b1020',
  cheek: '#ff8fb1',
  cap: '#e8ecff',
  hoodie: '#3a4f8f',
  hoodieTop: '#5a74c4',
  gold: '#f5c542',
}

function pixels(tier: Tier): Pixel[] {
  const hoodie = tier >= 3
  const arm = hoodie ? c.hoodie : c.light

  const p: Pixel[] = [
    [2, 4, 16, 14, c.body],
    [3, 5, 4, 1, c.light],
    [3, 6, 1, 2, c.light],
    [16, 5, 1, 1, c.light],
    [2, 17, 16, 1, c.shadow],
    [0, 10, 2, 4, arm],
    [18, 10, 2, 4, arm],
    [5, 18, 3, 1, c.shadow],
    [12, 18, 3, 1, c.shadow],
    [5, 8, 3, 3, c.white],
    [12, 8, 3, 3, c.white],
    [6, 9, 2, 2, c.ink],
    [13, 9, 2, 2, c.ink],
    [7, 13, 1, 1, c.ink],
    [8, 14, 4, 1, c.ink],
    [12, 13, 1, 1, c.ink],
  ]

  if (tier >= 1) {
    p.push([4, 12, 2, 1, c.cheek], [14, 12, 2, 1, c.cheek])
  }

  if (tier === 1) {
    p.push([9, 3, 2, 1, c.light], [10, 2, 2, 1, c.light], [11, 1, 1, 1, c.light])
  }

  if (tier >= 2) {
    p.push(
      [4, 2, 12, 1, c.cap],
      [3, 3, 14, 2, c.cap],
      [1, 5, 18, 1, c.cap],
      [9, 3, 2, 1, c.body],
    )
  }

  if (hoodie) {
    p.push(
      [4, 8, 5, 3, c.ink],
      [11, 8, 5, 3, c.ink],
      [9, 9, 2, 1, c.ink],
      [5, 8, 1, 1, c.light],
      [12, 8, 1, 1, c.light],
      [2, 15, 16, 3, c.hoodie],
      [2, 15, 16, 1, c.hoodieTop],
    )
    if (tier === 3) p.push([7, 16, 1, 2, c.cap], [12, 16, 1, 2, c.cap])
  }

  if (tier === 4) {
    p.push(
      [5, 1, 10, 1, c.gold],
      [5, 0, 1, 1, c.gold],
      [9, 0, 2, 1, c.gold],
      [14, 0, 1, 1, c.gold],
      [6, 15, 1, 1, c.gold],
      [7, 16, 1, 1, c.gold],
      [8, 17, 4, 1, c.gold],
      [12, 16, 1, 1, c.gold],
      [13, 15, 1, 1, c.gold],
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
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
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
