export const LEGAL_CONTACT = 'buddy@basedbuddy.dev'
export const LEGAL_UPDATED = 'December 1, 2026'

export type LegalSection = {
  title: string
  body: React.ReactNode
}

export function ContactEmail() {
  return (
    <a
      href={`mailto:${LEGAL_CONTACT}`}
      className="text-fg underline decoration-line underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:text-brand"
    >
      {LEGAL_CONTACT}
    </a>
  )
}

export function LegalPage({
  title,
  sections,
}: {
  title: string
  sections: LegalSection[]
}) {
  return (
    <>
      <header className="px-6 pb-12 pt-10 md:px-10 md:pb-16 md:pt-14">
        <p className="font-mono text-sm uppercase tracking-[0.1em] text-brand">
          Legal
        </p>
        <h1 className="mt-6 text-balance text-[clamp(3rem,10vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.055em] text-fg">
          {title}
        </h1>
        <p className="mt-6 font-mono text-xs tracking-[0.1em] text-dim">
          Last updated: {LEGAL_UPDATED}
        </p>
      </header>

      <div className="px-6 pb-16 md:px-10 md:pb-24">
        <ol className="max-w-2xl border-t border-line">
          {sections.map((section, i) => (
            <li
              key={section.title}
              className="flex flex-col gap-3 border-b border-line py-8 md:flex-row md:gap-10"
            >
              <span className="font-mono text-sm tracking-[0.1em] text-brand md:w-10 md:shrink-0 md:pt-1">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h2 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-fg">
                  {section.title}
                </h2>
                <div className="mt-3 text-pretty text-lg leading-relaxed text-dim">
                  {section.body}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
