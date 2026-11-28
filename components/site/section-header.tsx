import type { SectionMeta } from '@/lib/site-content'

export function SectionHeader({
  section,
  aside,
  tightDescription = false,
}: {
  section: SectionMeta
  /** Optional pull line shown to the right of the title on desktop. */
  aside?: string
  /** Sit the description directly under the title (about 16px of visible space). */
  tightDescription?: boolean
}) {
  return (
    <header className="px-6 pb-12 pt-10 md:px-10 md:pb-16 md:pt-14">
      <p className="font-mono text-sm tracking-[0.1em]">
        <span className="text-brand">{section.number}</span>
        <span className="text-dim"> / </span>
        <span className="uppercase text-dim">{section.title}</span>
      </p>
      <div
        className={
          aside
            ? 'mt-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,27.5rem)] md:items-end md:gap-x-10'
            : 'mt-6'
        }
        style={aside ? { alignItems: 'last baseline' } : undefined}
      >
        <h1 className="text-[clamp(3.5rem,12vw,9.5rem)] font-bold leading-[0.85] tracking-[-0.055em] text-fg">
          {section.title}
        </h1>
        {aside && (
          <p className="mt-8 text-2xl font-medium leading-snug tracking-[-0.02em] text-fg md:mt-0 md:text-[2rem] md:leading-[1.2]">
            {aside}
          </p>
        )}
      </div>
      <p
        className={
          tightDescription
            ? '-mt-0.5 max-w-md text-lg leading-relaxed text-dim'
            : 'mt-6 max-w-md text-lg leading-relaxed text-dim'
        }
      >
        {section.description}
      </p>
    </header>
  )
}
