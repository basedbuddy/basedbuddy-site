import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { CardData } from '@/lib/site-content'

const base =
  'group block h-full border border-line bg-panel p-6 transition-colors duration-300 md:p-7'

function CardBody({ tag, title, description, href }: CardData) {
  return (
    <>
      {(tag || href) && (
        <div className="flex items-start justify-between gap-4">
          {tag && (
            <span className="border border-line px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-dim">
              {tag}
            </span>
          )}
          {href && (
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 shrink-0 text-fg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
            />
          )}
        </div>
      )}
      <h3
        className={cn(
          'text-2xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-3xl',
          (tag || href) && 'mt-6',
        )}
      >
        {title}
      </h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-dim">
        {description}
      </p>
    </>
  )
}

function CardEntries({ entries }: { entries: NonNullable<CardData['entries']> }) {
  return (
    <ul className="mt-6 border-t border-line">
      {entries.map((entry) => (
        <li key={entry.href} className="border-b border-line">
          <Link
            href={entry.href}
            className="group/entry flex items-center justify-between gap-4 border-l-2 border-brand bg-brand/[0.06] px-4 py-4 transition-colors duration-300 hover:bg-brand/[0.12] focus-visible:bg-brand/[0.12]"
          >
            <span>
              <span className="block text-lg font-bold tracking-[-0.02em] text-brand">
                {entry.title}
              </span>
              {entry.description && (
                <span className="mt-1 block text-sm text-dim">
                  {entry.description}
                </span>
              )}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 shrink-0 text-brand transition-transform duration-300 ease-out group-hover/entry:-translate-y-1 group-hover/entry:translate-x-1 group-focus-visible/entry:-translate-y-1 group-focus-visible/entry:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Card(card: CardData) {
  const { href } = card

  if (!href) {
    return (
      <article className={base}>
        <CardBody {...card} />
        {card.entries && card.entries.length > 0 && (
          <CardEntries entries={card.entries} />
        )}
      </article>
    )
  }

  const classes = cn(base, 'hover:border-brand focus-visible:border-brand')

  return href.startsWith('/') ? (
    <Link href={href} className={classes}>
      <CardBody {...card} />
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      <CardBody {...card} />
    </a>
  )
}

export function CardGrid({ cards }: { cards: CardData[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {cards.map((card) => (
        <li key={card.title}>
          <Card {...card} />
        </li>
      ))}
    </ul>
  )
}
