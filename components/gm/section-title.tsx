export function SectionTitle({
  id,
  eyebrow,
  label,
  title,
}: {
  id: string
  eyebrow: string
  label: string
  title: string
}) {
  return (
    <>
      <p className="font-mono text-sm tracking-[0.1em]">
        <span className="text-brand">{eyebrow}</span>
        <span className="text-dim"> / </span>
        <span className="uppercase text-dim">{label}</span>
      </p>
      <h2
        id={id}
        className="mt-4 text-4xl font-bold leading-[0.95] tracking-[-0.045em] text-fg md:text-5xl"
      >
        {title}
      </h2>
    </>
  )
}
