import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { Block } from '@/lib/site-content'
import { Body } from './rich-text'

export function PostLayout({
  backHref,
  backLabel,
  meta,
  title,
  body,
}: {
  backHref: string
  backLabel: string
  /** A date for posts, or a tag such as GAME or TOOL for offchain items. */
  meta: string
  title: string
  body: Block[]
}) {
  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <Link
        href={backHref}
        className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-dim transition-colors hover:text-brand focus-visible:text-brand"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
        />
        {backLabel}
      </Link>

      <p className="mt-14 font-mono text-xs tracking-[0.16em] text-brand">
        {meta}
      </p>
      <h1 className="mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.045em] text-fg">
        {title}
      </h1>

      <div className="mt-12 md:mt-14">
        <Body blocks={body} />
      </div>
    </article>
  )
}
