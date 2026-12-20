import Image from 'next/image'
import { site } from '@/lib/site-content'

export function Hero() {
  return (
    <section className="px-6 pt-6 md:px-10 md:pt-8">
      <div className="relative h-[30vh] min-h-44 border border-line md:h-[42vh]">
        <Image
          src="/images/base-banner-new.png"
          alt="A highway at night with streaks of blue light running toward the horizon, captioned All Roads Lead to Base"
          fill
          priority
          sizes="(min-width: 1360px) 1280px, 100vw"
          className="object-cover object-[100%_48%] md:object-[50%_48%]"
        />
      </div>

      <div className="grid gap-8 pb-12 pt-8 md:grid-cols-12 md:gap-x-6 md:pb-16 md:pt-10">
        <div className="md:col-span-3">
          <div className="flex items-end gap-5 md:flex-col md:items-start">
            <div className="border border-line bg-panel p-1">
              <Image
                src="/images/profile.png"
                alt="Based Buddy profile picture, a pixel art character with a pipe on a blue background"
                width={80}
                height={80}
                className="block size-20 [image-rendering:pixelated]"
              />
            </div>
            <div className="font-mono text-xs leading-relaxed">
              <p className="text-fg">{site.handle}</p>
              <p className="text-dim">{site.basename}</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-9">
          <h1 className="text-[clamp(2.5rem,7vw,5.75rem)] font-bold leading-[0.94] tracking-[-0.045em] text-fg">
            {site.headline.lead}{' '}
            <span className="text-brand">{site.headline.highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-dim">
            {site.intro}
          </p>
          <p className="mt-8 font-mono text-xs tracking-wide text-dim">
            <span aria-hidden="true" className="mr-2 text-brand">
              {'>'}
            </span>
            {site.status}
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-brand"
            />
          </p>
        </div>
      </div>
    </section>
  )
}
