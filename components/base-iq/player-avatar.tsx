import { cn } from '@/lib/utils'

export function PlayerAvatar({
  src,
  handle,
  size = 24,
  className,
}: {
  src: string | null
  handle: string | null
  size?: number
  className?: string
}) {
  if (!src) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size }}
        className={cn(
          'flex shrink-0 items-center justify-center rounded-md border border-line bg-ink font-mono text-[10px] uppercase text-brand',
          className,
        )}
      >
        {(handle ?? 'B').charAt(0)}
      </span>
    )
  }
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      referrerPolicy="no-referrer"
      style={{ width: size, height: size }}
      className={cn('shrink-0 rounded-md border border-line object-cover', className)}
    />
  )
}
