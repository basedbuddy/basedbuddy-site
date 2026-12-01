'use client'

import { formatScore, formatSeconds } from '@/lib/base-iq/rules'
import type { LeaderboardPayload, LeaderboardRow } from '@/lib/base-iq/types'
import { cn } from '@/lib/utils'
import { PlayerAvatar } from './player-avatar'

const head =
  'whitespace-nowrap px-4 py-3 text-left font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-dim'
const cell = 'whitespace-nowrap px-4 py-3 tabular-nums'

function Row({ row, mine }: { row: LeaderboardRow; mine: boolean }) {
  return (
    <tr
      aria-current={mine ? 'true' : undefined}
      className={cn(
        'border-t border-line',
        mine ? 'bg-brand text-white' : 'text-fg',
      )}
    >
      <td className={cn(cell, 'font-mono text-xs', mine ? 'text-white' : 'text-dim')}>
        {row.rank}
      </td>
      <td className={cell}>
        <div className="flex items-center gap-3">
          <PlayerAvatar src={row.avatar} handle={row.handle} size={24} />
          {row.handle ? (
            <a
              href={`https://x.com/${row.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'font-bold transition-colors',
                mine ? 'hover:underline' : 'hover:text-brand',
              )}
            >
              @{row.handle}
            </a>
          ) : (
            <span className="font-bold">Anon</span>
          )}
        </div>
      </td>
      <td className={cell}>{row.dailyScore === null ? '' : formatScore(row.dailyScore)}</td>
      <td className={cell}>{formatSeconds(row.dailyAvgMs)}</td>
      <td className={cn(cell, 'font-bold')}>
        {row.iqBest === null ? '' : formatScore(row.iqBest)}
      </td>
      <td className={cell}>{formatSeconds(row.iqAvgMs)}</td>
    </tr>
  )
}

export function Leaderboard({
  data,
  error,
  loading,
  onRetry,
}: {
  data: LeaderboardPayload | undefined
  error: Error | undefined
  loading: boolean
  onRetry: () => void
}) {
  return (
    <section aria-labelledby="leaderboard-heading" className="mt-16 md:mt-20">
      <p className="font-mono text-sm tracking-[0.1em]">
        <span className="text-brand">TOP 100</span>
        <span className="text-dim"> / </span>
        <span className="uppercase text-dim">Leaderboard</span>
      </p>
      <h2
        id="leaderboard-heading"
        className="mt-4 text-4xl font-bold leading-[0.95] tracking-[-0.045em] text-fg md:text-5xl"
      >
        Who is the most Based?
      </h2>

      <div className="mt-8 overflow-x-auto border border-line bg-panel">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr>
              <th scope="col" className={head}>Rank</th>
              <th scope="col" className={head}>Player</th>
              <th scope="col" className={head}>Daily score</th>
              <th scope="col" className={head}>Daily avg time</th>
              <th scope="col" className={head}>Base IQ best</th>
              <th scope="col" className={head}>Base IQ avg time</th>
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: 5 }, (_, i) => (
                <tr key={i} className="border-t border-line">
                  <td colSpan={6} className="px-4 py-3">
                    <div className="h-6 animate-pulse bg-line/60" />
                  </td>
                </tr>
              ))}

            {!loading && error && (
              <tr className="border-t border-line">
                <td colSpan={6} className="px-4 py-10 text-center text-dim">
                  Could not load the leaderboard.{' '}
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
                  No scores yet. Be the first 🟦
                </td>
              </tr>
            )}

            {!loading &&
              !error &&
              data?.rows.map((row) => (
                <Row key={row.playerId} row={row} mine={row.playerId === data.meId} />
              ))}

            {!loading && !error && data?.pinned && (
              <>
                <tr aria-hidden="true" className="border-t border-line">
                  <td colSpan={6} className="px-4 py-1 text-center font-mono text-xs text-dim">
                    ...
                  </td>
                </tr>
                <Row row={data.pinned} mine />
              </>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
