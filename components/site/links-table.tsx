import { ArrowUpRight } from 'lucide-react'
import { links } from '@/lib/site-content'

export function LinksTable() {
  return (
    <ul className="border-t border-line">
      {links.map((link) => {
        const external = !link.href.startsWith('mailto:')
        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="group grid grid-cols-[6.5rem_1fr_auto] items-center gap-x-4 border-b border-line py-5 text-fg transition-colors hover:text-brand focus-visible:text-brand md:grid-cols-[14rem_1fr_auto] md:py-6"
            >
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-dim transition-colors group-hover:text-brand group-focus-visible:text-brand">
                {link.label}
              </span>
              <span className="truncate text-lg font-bold tracking-[-0.02em] md:text-2xl">
                {link.handle}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
