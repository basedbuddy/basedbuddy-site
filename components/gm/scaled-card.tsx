'use client'

import { useEffect, useRef, useState } from 'react'
import type { CardModel } from '@/lib/gm-config'
import { GmCard, INNER_HEIGHT, INNER_WIDTH } from './gm-card'

/** Renders the fixed size GM card scaled to its container width. */
export function ScaledCard({ model, label }: { model: CardModel; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / INNER_WIDTH)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${INNER_WIDTH} / ${INNER_HEIGHT}` }}
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-300"
        style={{ transform: `scale(${scale ?? 0})`, opacity: scale ? 1 : 0 }}
      >
        <GmCard
          model={model}
          sans="var(--font-geist), sans-serif"
          mono="var(--font-geist-mono), monospace"
          framed={false}
        />
      </div>
    </div>
  )
}
