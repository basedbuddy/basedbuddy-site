import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export type PagerLink = { href: string; label: string; title: string }

const panel =
  'group flex h-full flex-col gap-3 border border-line bg-panel p-5 transition-colors duration-300 hover:border-brand focus-visible:border-brand md:p-6'

export function Pager({
  previous,
  next,
}: {
  previous?: PagerLink
  next?: PagerLink
}) {
  if (!previous && !next) return null

  return (
    <nav
      aria-label="More to read"
      className="mt-16 grid gap-4 border-t border-line pt-10 md:mt-20 md:grid-cols-2"
    >
      {previous && (
        <Link href={previous.href} className={panel}>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-dim transition-colors group-hover:text-brand">
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            {previous.label}
          </span>
          <span className="text-xl font-bold leading-tight tracking-[-0.025em] text-fg">
            {previous.title}
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={next.href}
          className={cn(panel, 'md:items-end md:text-right', !previous && 'md:col-start-2')}
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-dim transition-colors group-hover:text-brand">
            {next.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </span>
          <span className="text-xl font-bold leading-tight tracking-[-0.025em] text-fg">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  )
}
