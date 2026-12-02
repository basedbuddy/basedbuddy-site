import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export function PieceHeader({
  backHref,
  backLabel,
  eyebrow,
  title,
  summary,
  badge,
}: {
  backHref: string
  backLabel: string
  eyebrow: React.ReactNode
  title: string
  summary?: string
  badge?: string
}) {
  return (
    <header>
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

      <div className="mt-14 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em]">
        {eyebrow}
      </div>
      {badge ? (
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <h1 className="max-w-4xl text-[clamp(2.25rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.045em] text-fg">
            {title}
          </h1>
          <span className="border border-line px-2 py-1 font-mono text-[10px] tracking-[0.16em] text-dim">
            {badge}
          </span>
        </div>
      ) : (
        <h1 className="mt-5 max-w-4xl text-[clamp(2.25rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.045em] text-fg">
          {title}
        </h1>
      )}
      {summary && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim md:text-xl">
          {summary}
        </p>
      )}
    </header>
  )
}
