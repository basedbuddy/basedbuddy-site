'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { nav, site } from '@/lib/site-content'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <div className="mx-auto flex h-12 max-w-[1360px] items-center justify-between gap-6 border-x border-line px-6 md:px-10">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.18em] text-fg transition-colors hover:text-brand"
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="-mr-2 hidden md:block">
          <ul className="flex items-center gap-3">
            {nav.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group relative block px-2 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors',
                      active ? 'text-brand' : 'text-dim hover:text-fg',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-2 bottom-2 h-px origin-left bg-brand transition-transform duration-300 ease-out',
                        active
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 flex items-center gap-2 px-2 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:text-brand md:hidden"
        >
          {open ? (
            <X aria-hidden="true" className="size-4" />
          ) : (
            <Menu aria-hidden="true" className="size-4" />
          )}
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-line bg-ink md:hidden"
        >
          <ul>
            {nav.map((item, index) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href} className="border-t border-line first:border-t-0">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] transition-colors',
                      active ? 'text-brand' : 'text-dim hover:text-fg',
                    )}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-[10px] text-dim">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
