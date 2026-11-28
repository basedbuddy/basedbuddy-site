import { ArrowUpRight } from 'lucide-react'
import type {
  BasedLink,
  BasedLinkCategory,
  BasedSocial,
} from '@/lib/site-content'
import { BrandIcon } from '@/components/site/brand-icons'

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

function LinkLogo({ name, logo }: Pick<BasedLink, 'name' | 'logo'>) {
  if (!logo) {
    return (
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-ink font-mono text-sm font-medium uppercase text-brand"
      >
        {name.charAt(0)}
      </span>
    )
  }

  return (
    <img
      src={logo}
      alt=""
      width={44}
      height={44}
      loading="lazy"
      decoding="async"
      className="size-11 shrink-0 rounded-xl border border-line bg-ink object-cover"
    />
  )
}

function BasedLinkCard({ link }: { link: BasedLink }) {
  return (
    <article className="flex h-full flex-col border border-line bg-panel p-6 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand focus-within:border-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-7">
      <div className="flex items-center gap-4">
        <LinkLogo name={link.name} logo={link.logo} />
        <h3 className="text-xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-2xl">
          {link.name}
        </h3>
      </div>
      <p className="mt-5 flex-1 text-base leading-relaxed text-dim">
        {link.description}
      </p>
      <div className="mt-6 flex items-center gap-2">
        <a
          href={link.website}
          {...external}
          className="group inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
        >
          {link.websiteLabel ?? 'Website'}
          <span className="sr-only"> for {link.name} (opens in a new tab)</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
        {link.x && (
          <a
            href={link.x}
            {...external}
            aria-label={`${link.name} on X (opens in a new tab)`}
            className="inline-flex size-[34px] items-center justify-center border border-line text-dim transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
          >
            <BrandIcon name="x" className="size-3.5" />
          </a>
        )}
      </div>
    </article>
  )
}

function SocialPills({ links }: { links: BasedSocial[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            {...external}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
          >
            <BrandIcon name={social.icon} className="size-3.5" />
            {social.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function CategorySection({
  category,
  index,
}: {
  category: BasedLinkCategory
  index: number
}) {
  const headingId = `${category.id}-heading`

  return (
    <section
      id={category.id}
      aria-labelledby={headingId}
      className="scroll-mt-16 border-t border-line px-6 py-12 md:px-10 md:py-16"
    >
      <p className="font-mono text-sm tracking-[0.1em]">
        <span className="text-brand">{String(index + 1).padStart(2, '0')}</span>
        <span className="text-dim"> / </span>
        <span className="uppercase text-dim">{category.label}</span>
      </p>
      <h2
        id={headingId}
        className="mt-4 text-4xl font-bold leading-[0.95] tracking-[-0.045em] text-fg md:text-5xl"
      >
        {category.title}
      </h2>
      {category.intro && (
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-dim">
          {category.intro}
        </p>
      )}
      <div className="mt-8 md:mt-10">
        {category.layout === 'pills' ? (
          <SocialPills links={category.links} />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.links.map((link) => (
              <li key={link.name}>
                <BasedLinkCard link={link} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export function BasedLinksJump({
  categories,
}: {
  categories: BasedLinkCategory[]
}) {
  return (
    <nav aria-label="Categories" className="px-6 pb-10 md:px-10 md:pb-14">
      <ul className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <li key={category.id}>
            <a
              href={`#${category.id}`}
              className="block border border-line px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-dim transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand"
            >
              {category.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function BasedLinksSections({
  categories,
}: {
  categories: BasedLinkCategory[]
}) {
  return (
    <div>
      {categories.map((category, index) => (
        <CategorySection
          key={category.id}
          category={category}
          index={index}
        />
      ))}
    </div>
  )
}
