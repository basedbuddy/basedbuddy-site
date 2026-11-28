import { site } from '@/lib/site-content'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="flex flex-col gap-2 px-6 py-8 font-mono text-[11px] tracking-wide text-dim md:flex-row md:items-center md:justify-between md:px-10">
        <p>{site.domain}</p>
        <p>{site.disclaimer}</p>
      </div>
    </footer>
  )
}
