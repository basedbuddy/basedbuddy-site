import { ArrowUpRight } from 'lucide-react'
import { AGENTECONOMY_CREDIT, CREDITS, DISCLAIMER } from '@/lib/pulse/shared'

export function PulseCredits({ agenteconomy }: { agenteconomy: boolean }) {
  const links = agenteconomy ? [...CREDITS, AGENTECONOMY_CREDIT] : CREDITS
  return (
    <footer className="mt-20 flex flex-col gap-5 border-t border-line pt-8 md:mt-24">
      <ul className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Data sources">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.1em] text-dim transition-colors hover:text-brand"
            >
              {link.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </li>
        ))}
      </ul>
      <p className="max-w-3xl text-xs leading-relaxed text-dim">{DISCLAIMER}</p>
    </footer>
  )
}
