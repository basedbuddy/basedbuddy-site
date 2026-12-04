'use client'

import { shortAddress, tierInfo } from '@/lib/gm-config'
import type { BoardPayload, BoardRow } from '@/lib/gm-server'
import { cn } from '@/lib/utils'
import { SectionTitle } from './section-title'

const head =
  'whitespace-nowrap px-4 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-dim'
const cell = 'whitespace-nowrap px-4 py-3 tabular-nums'

const medals: Record<number, string> = { 1: '#f5c542', 2: '#c3cbe0', 3: '#d98a52' }

function Row({ row, mine }: { row: BoardRow; mine: boolean }) {
  const medal = medals[row.rank]
  const tier = tierInfo(row.tier)
  return (
    <tr
      aria-current={mine ? 'true' : undefined}
      className={cn('border-t border-line text-fg', mine && 'bg-brand/15')}
      style={mine ? { boxShadow: 'inset 2px 0 0 #0052ff' } : undefined}
    >
      <td className={cn(cell, 'font-mono text-xs')}>
        {medal ? (
          <span
            className="inline-flex size-7 items-center justify-center border font-bold"
            style={{ borderColor: medal, color: medal }}
          >
            {row.rank}
          </span>
        ) : (
          <span className="inline-flex size-7 items-center justify-center text-dim">{row.rank}</span>
        )}
      </td>
      <td className={cell}>
        <div className="flex items-center gap-2" title={row.address}>
          <div className="flex min-w-0 flex-col">
            <span
              className={cn(
                'max-w-56 truncate',
                row.name ? 'text-sm font-bold' : 'font-mono text-sm',
              )}
            >
              {row.name ?? shortAddress(row.address)}
            </span>
            {row.name && (
              <span className="font-mono text-[11px] text-dim">{shortAddress(row.address)}</span>
            )}
          </div>
          {mine && <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-brand">YOU</span>}
        </div>
      </td>
      <td className={cell}>{row.current}</td>
      <td className={cn(cell, 'font-bold')}>{row.best}</td>
      <td className={cell}>{row.total}</td>
      <td className={cell}>
        {tier && (
          <span className="text-sm font-bold" style={{ color: tier.color }}>
            {tier.name}
          </span>
        )}
      </td>
    </tr>
  )
}

export function Leaderboard({
  data,
  error,
  loading,
  address,
  onRetry,
}: {
  data: BoardPayload | undefined
  error: Error | undefined
  loading: boolean
  address: string | undefined
  onRetry: () => void
}) {
  const me = address?.toLowerCase()

  return (
    <section aria-labelledby="gm-leaderboard-heading" className="mt-20 md:mt-24">
      <SectionTitle
        id="gm-leaderboard-heading"
        eyebrow="TOP 10"
        label="Leaderboard"
        title="Early risers"
      />

      <div className="mt-8 overflow-x-auto border border-line bg-panel">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead>
            <tr>
              <th scope="col" className={head}>Rank</th>
              <th scope="col" className={head}>Wallet</th>
              <th scope="col" className={head}>Current streak</th>
              <th scope="col" className={head}>Best streak</th>
              <th scope="col" className={head}>Total GMs</th>
              <th scope="col" className={head}>Tier</th>
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: 5 }, (_, i) => (
                <tr key={i} className="border-t border-line">
                  <td colSpan={6} className="px-4 py-3">
                    <div className="h-7 animate-pulse bg-line/60" />
                  </td>
                </tr>
              ))}

            {!loading && error && (
              <tr className="border-t border-line">
                <td colSpan={6} className="px-4 py-10 text-center text-dim">
                  The board is taking a breather.{' '}
                  <button
                    type="button"
                    onClick={onRetry}
                    className="font-mono text-xs uppercase tracking-[0.14em] text-brand hover:underline"
                  >
                    Try again
                  </button>
                </td>
              </tr>
            )}

            {!loading && !error && data && data.rows.length === 0 && (
              <tr className="border-t border-line">
                <td colSpan={6} className="px-4 py-10 text-center text-lg text-dim">
                  Be the first on the board. Say GM.
                </td>
              </tr>
            )}

            {!loading &&
              !error &&
              data?.rows.map((row) => <Row key={row.address} row={row} mine={row.address === me} />)}

            {!loading && !error && data?.me && (
              <>
                <tr aria-hidden="true" className="border-t border-line">
                  <td colSpan={6} className="px-4 py-1 text-center font-mono text-xs text-dim">
                    ...
                  </td>
                </tr>
                <Row row={data.me} mine />
              </>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
