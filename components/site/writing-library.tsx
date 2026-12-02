'use client'

import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { PieceTag } from './piece-tag'

export type LibraryItem = {
  slug: string
  type: 'article' | 'book'
  title: string
  summary: string
  date: string
  chapterCount?: number
}

type Filter = 'all' | 'article' | 'book'

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'ALL' },
  { value: 'article', label: 'ARTICLES' },
  { value: 'book', label: 'BOOKS' },
]

export function WritingLibrary({ items }: { items: LibraryItem[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const visible =
    filter === 'all' ? items : items.filter((item) => item.type === filter)

  return (
    <div>
      <div
        role="group"
        aria-label="Filter writing"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-4"
      >
        {filters.map(({ value, label }) => {
          const active = filter === value
          return (
            <button
              key={value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(value)}
              className={cn(
                'border-b py-1 font-mono text-xs tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-brand',
                active
                  ? 'border-brand text-brand'
                  : 'border-transparent text-dim hover:text-fg',
              )}
            >
              {label}
            </button>
          )
        })}
      </div>

      {items.length === 0 ? (
        <EmptyPanel
          title="First pieces coming soon."
          line="Articles, stories and books will live here."
        />
      ) : visible.length === 0 ? (
        <EmptyPanel
          title={`No ${filter === 'book' ? 'books' : 'articles'} yet.`}
          line="Try another filter."
        />
      ) : (
        <ul>
          {visible.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/writing/${item.slug}`}
                className="group grid gap-3 border-b border-l-2 border-b-line border-l-brand bg-brand/[0.06] px-4 py-6 transition-colors duration-300 hover:bg-brand/[0.12] focus-visible:bg-brand/[0.12] md:grid-cols-12 md:gap-x-6"
              >
                <span className="font-mono text-xs tracking-wide text-dim md:col-span-2 md:pt-2">
                  {item.date}
                </span>
                <span className="block md:col-span-8">
                  <span className="block text-xl font-bold tracking-[-0.025em] text-brand md:text-2xl">
                    {item.title}
                  </span>
                  <span className="mt-2 block text-base leading-relaxed text-dim">
                    {item.summary}
                  </span>
                  {item.type === 'book' && item.chapterCount !== undefined && (
                    <span className="mt-3 block font-mono text-xs uppercase tracking-[0.1em] text-dim">
                      {item.chapterCount}{' '}
                      {item.chapterCount === 1 ? 'chapter' : 'chapters'}
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-3 md:col-span-2 md:justify-end md:pt-0.5">
                  <PieceTag type={item.type} />
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-brand transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-focus-visible:-translate-y-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function EmptyPanel({ title, line }: { title: string; line: string }) {
  return (
    <div className="mt-8 border border-line bg-panel px-6 py-14 md:px-10 md:py-20">
      <p className="text-2xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-3xl">
        {title}
      </p>
      <p className="mt-3 text-base leading-relaxed text-dim">{line}</p>
    </div>
  )
}
