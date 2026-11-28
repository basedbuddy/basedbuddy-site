import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { featuredLinks, sections } from '@/lib/site-content'

export function QuickLinks() {
  return (
    <section
      aria-label="Links"
      className="border-t border-line px-6 py-8 md:px-10"
    >
      <ul className="flex flex-wrap items-center gap-3">
        {featuredLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-line px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-dim transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li className="sm:ml-auto">
          <Link
            href={sections.links.href}
            className="group inline-flex items-center gap-2 py-2 font-mono text-xs tracking-[0.14em] text-fg transition-colors hover:text-brand focus-visible:text-brand"
          >
            All links
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </li>
      </ul>
    </section>
  )
}
