import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { tiles } from '@/lib/site-content'

export function Tiles() {
  return (
    <section
      aria-label="Sections"
      className="border-t border-line px-6 py-10 md:px-10 md:py-12"
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {tiles.map((tile) => (
          <li key={tile.href}>
            <Link
              href={tile.href}
              className="group flex h-full flex-col border border-line bg-panel p-6 transition-colors duration-300 hover:border-brand focus-visible:border-brand md:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm tracking-[0.1em] text-brand">
                  {tile.number}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 text-fg transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand group-focus-visible:text-brand"
                />
              </div>
              <h2 className="mt-8 text-4xl font-bold leading-none tracking-[-0.045em] text-fg md:text-5xl">
                {tile.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-dim">
                {tile.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
