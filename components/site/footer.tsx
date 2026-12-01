import Link from 'next/link'
import { site } from '@/lib/site-content'

const legalLinks = [
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
]

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="flex flex-col gap-2 px-6 py-8 font-mono text-[11px] tracking-wide text-dim md:flex-row md:items-center md:justify-between md:px-10">
        <p>{site.domain}</p>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
          <nav aria-label="Legal" className="flex gap-4">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-brand focus-visible:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p>{site.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
