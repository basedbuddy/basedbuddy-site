'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { LifeChapter } from '@/lib/site-content'
import { Reveal } from './reveal'

type Follow = { line: string; buttons: { label: string; href: string }[] }

export function LifeStory({
  chapters,
  follow,
}: {
  chapters: LifeChapter[]
  follow: Follow
}) {
  const [active, setActive] = useState(chapters[0]?.id)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current = chapters[0].id
      for (const chapter of chapters) {
        const node = document.getElementById(chapter.id)
        if (node && node.getBoundingClientRect().top <= line) {
          current = chapter.id
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      if (atBottom) current = chapters[chapters.length - 1].id
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [chapters])

  return (
    <div className="border-t border-line pt-8 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
      <nav aria-label="Chapters" className="hidden lg:block">
        <ol className="sticky top-24 border-l border-line">
          {chapters.map((chapter) => {
            const current = chapter.id === active
            return (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  aria-current={current ? 'location' : undefined}
                  className={cn(
                    '-ml-px block border-l py-2.5 pl-4 font-mono text-xs tracking-[0.14em] transition-colors',
                    current
                      ? 'border-brand text-brand'
                      : 'border-transparent text-dim hover:text-fg',
                  )}
                >
                  {chapter.number ? `${chapter.number} ${chapter.label}` : chapter.label}
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      <div>
        <div>
          {chapters.map((chapter) => (
            <section
              key={chapter.id}
              id={chapter.id}
              aria-labelledby={`${chapter.id}-title`}
              className="max-w-[65ch] scroll-mt-24 border-t border-line pb-14 pt-8 text-[19px] first:border-t-0 first:pt-0 md:pb-20 md:pt-10"
            >
              <Reveal>
                <p className="font-mono text-sm leading-9 tracking-[0.1em] text-brand">
                  {chapter.number && (
                    <>
                      <span>{chapter.number}</span>
                      <span className="text-dim"> / </span>
                    </>
                  )}
                  <span>{chapter.label}</span>
                </p>
                <h2
                  id={`${chapter.id}-title`}
                  className="mt-3 text-3xl font-bold leading-tight tracking-[-0.035em] text-fg md:text-4xl"
                >
                  {chapter.title}
                </h2>
                <div className="mt-8 space-y-6 leading-[1.7] text-[#D5D8DD]">
                  {chapter.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </section>
          ))}

          <Reveal className="max-w-[65ch]">
            <div className="flex flex-col gap-6 border border-line bg-panel p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <p className="text-xl font-bold leading-tight tracking-[-0.025em] text-fg">
                {follow.line}
              </p>
              <ul className="flex flex-wrap items-center gap-3">
                {follow.buttons.map((button) => (
                  <li key={button.label}>
                    <a
                      href={button.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-line px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-dim transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
                    >
                      {button.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
