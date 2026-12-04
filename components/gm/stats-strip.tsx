function Stat({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex flex-col gap-2 bg-panel px-4 py-4 md:px-6 md:py-5">
      <dt className="font-mono text-[10px] tracking-[0.16em] text-dim">{label}</dt>
      <dd className="text-2xl font-bold leading-none tracking-[-0.03em] text-fg tabular-nums md:text-3xl">
        {value === null ? (
          <span className="block h-7 w-16 animate-pulse bg-line/70 md:h-8" aria-label="Loading" />
        ) : (
          value
        )}
      </dd>
    </div>
  )
}

const format = (value: bigint | number | undefined) =>
  value === undefined ? null : Number(value).toLocaleString('en-US')

export function StatsStrip({
  totalGms,
  players,
  badges,
  playersUnavailable,
}: {
  totalGms: bigint | undefined
  players: number | undefined
  badges: bigint | undefined
  playersUnavailable: boolean
}) {
  return (
    <dl className="mt-12 grid grid-cols-3 gap-px border border-line bg-line md:mt-14">
      <Stat label="TOTAL GMs" value={format(totalGms)} />
      <Stat label="PLAYERS" value={playersUnavailable ? '-' : format(players)} />
      <Stat label="BADGES MINTED" value={format(badges)} />
    </dl>
  )
}
