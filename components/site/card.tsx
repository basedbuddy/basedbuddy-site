import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { CardData } from '@/lib/site-content'

const base =
  'group block h-full border border-line bg-panel p-6 transition-colors duration-300 md:p-7'

function CardBody({ tag, title, description, href }: CardData) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className="border border-line px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-dim">
          {tag}
        </span>
        {href && (
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 shrink-0 text-fg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
          />
        )}
      </div>
      <h3 className="mt-6 text-2xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-3xl">
        {title}
      </h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-dim">
        {description}
      </p>
    </>
  )
}

export function Card(card: CardData) {
  const { href } = card

  if (!href) {
    return (
      <article className={base}>
        <CardBody {...card} />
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
