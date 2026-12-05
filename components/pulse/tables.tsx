import type { ReactNode } from 'react'
import {
  formatDay,
  formatPrice,
  formatValue,
  relativeTime,
  type ProtocolRow,
  type PulseTables,
  type TableBlock,
  type TokenRow,
} from '@/lib/pulse/shared'
import { cn } from '@/lib/utils'
import { ChangeText } from './change'

const th = 'px-4 py-3 text-left font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-dim'
const td = 'border-t border-line px-4 py-3 text-sm'
const num = 'text-right tabular-nums'

function Panel<T>({
  title,
  block,
  now,
  className,
  children,
}: {
  title: string
  block: TableBlock<T> | null
  now: number
  className?: string
  children: (rows: T[]) => ReactNode
}) {
  return (
    <section className={cn('flex min-w-0 flex-col bg-panel', className)}>
      <h4 className="px-4 pb-1 pt-5 text-sm font-bold text-fg">{title}</h4>
      {block ? (
        <>
          <div className="overflow-x-auto">{children(block.rows)}</div>
          <p className="mt-auto border-t border-line px-4 py-3 text-xs text-dim">
            {'Source: '}
            <a
              href={block.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg underline decoration-line underline-offset-4 hover:text-brand"
            >
              {block.source}
            </a>
            {`, updated ${relativeTime(block.fetchedAt, now)}`}
          </p>
        </>
      ) : (
        <p className="px-4 pb-6 pt-3 text-sm text-dim">Unavailable right now</p>
      )}
    </section>
  )
}

function Empty({ cols }: { cols: number }) {
  return (
    <tr>
      <td colSpan={cols} className={cn(td, 'text-dim')}>
        Nothing to show right now.
      </td>
    </tr>
  )
}

function ProtocolTable({ rows, caption }: { rows: ProtocolRow[]; caption: string }) {
  return (
    <table className="w-full min-w-[28rem]">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col" className={cn(th, 'w-10')}>#</th>
          <th scope="col" className={th}>Protocol</th>
          <th scope="col" className={th}>Category</th>
          <th scope="col" className={cn(th, 'text-right')}>Base TVL</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && <Empty cols={4} />}
        {rows.map((row, i) => (
          <tr key={row.slug}>
            <td className={cn(td, 'font-mono text-xs text-dim')}>{i + 1}</td>
            <td className={cn(td, 'font-bold text-fg')}>
              <a
                href={`https://defillama.com/protocol/${row.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                {row.name}
              </a>
            </td>
            <td className={cn(td, 'text-dim')}>{row.category}</td>
            <td className={cn(td, num, 'text-fg')}>{formatValue(row.baseTvl, 'usd')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function TokenTable({ rows, caption }: { rows: TokenRow[]; caption: string }) {
  return (
    <table className="w-full min-w-[22rem]">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col" className={th}>Token</th>
          <th scope="col" className={cn(th, 'text-right')}>Price</th>
          <th scope="col" className={cn(th, 'text-right')}>24h</th>
          <th scope="col" className={cn(th, 'text-right')}>Mcap</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && <Empty cols={4} />}
        {rows.map((row) => (
          <tr key={row.id}>
            <td className={td}>
              <a
                href={`https://www.coingecko.com/en/coins/${row.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-fg hover:text-brand"
              >
                {row.symbol}
              </a>
              <span className="ml-2 text-dim">{row.name}</span>
            </td>
            <td className={cn(td, num, 'text-fg')}>{formatPrice(row.price)}</td>
            <td className={cn(td, num)}>
              <ChangeText change={row.change24h} />
            </td>
            <td className={cn(td, num, 'text-fg')}>{formatValue(row.marketCap, 'usd')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-dim">{title}</h3>
      {children}
    </div>
  )
}

export function PulseTablesView({ tables, now }: { tables: PulseTables; now: number }) {
  return (
    <section aria-labelledby="pulse-tables" className="mt-20 flex flex-col gap-12 md:mt-24">
      <div>
        <p className="font-mono text-sm tracking-[0.1em]">
          <span className="text-brand">DETAIL</span>
          <span className="text-dim"> / </span>
          <span className="text-dim">TABLES</span>
        </p>
        <h2
          id="pulse-tables"
          className="mt-4 text-4xl font-bold leading-[0.95] tracking-[-0.045em] text-fg md:text-5xl"
        >
          Behind the numbers
        </h2>
      </div>

      <Group title="Tokenized stocks">
        <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
          <Panel title="Top 10 by 24h volume" block={tables.stocks} now={now} className="lg:col-span-2">
            {(rows) => (
              <table className="w-full min-w-[46rem]">
                <caption className="sr-only">Top 10 tokenized stocks on Base by 24h volume</caption>
                <thead>
                  <tr>
                    <th scope="col" className={th}>Token</th>
                    <th scope="col" className={cn(th, 'text-right')}>Price</th>
                    <th scope="col" className={cn(th, 'text-right')}>24h</th>
                    <th scope="col" className={cn(th, 'text-right')}>24h volume</th>
                    <th scope="col" className={cn(th, 'text-right')}>Liquidity</th>
                    <th scope="col" className={cn(th, 'text-right')}>Mcap</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 && <Empty cols={6} />}
                  {rows.map((row) => (
                    <tr key={row.address}>
                      <td className={td}>
                        <a
                          href={`https://dexscreener.com/base/${row.address}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-fg hover:text-brand"
                        >
                          {row.symbol}
                        </a>
                        <span className="ml-2 text-dim">{row.name}</span>
                      </td>
                      <td className={cn(td, num, 'text-fg')}>{formatPrice(row.price)}</td>
                      <td className={cn(td, num)}>
                        <ChangeText change={row.change24h} />
                      </td>
                      <td className={cn(td, num, 'text-fg')}>{formatValue(row.volume24h, 'usd')}</td>
                      <td className={cn(td, num, 'text-fg')}>{formatValue(row.liquidity, 'usd')}</td>
                      <td className={cn(td, num, 'text-fg')}>{formatValue(row.marketCap, 'usd')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Panel>
          <Panel title="Newest listings" block={tables.newestStocks} now={now}>
            {(rows) => (
              <ul>
                {rows.length === 0 && <li className={cn(td, 'text-dim')}>Nothing to show right now.</li>}
                {rows.map((row) => (
                  <li key={row.address} className={cn(td, 'flex items-baseline justify-between gap-4')}>
                    <span className="min-w-0 truncate">
                      <span className="font-bold text-fg">{row.symbol}</span>
                      <span className="ml-2 text-dim">{row.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-dim">
                      {`First mint ${formatDay(row.firstMintDate)}`}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </Group>

      <Group title="x402 and agents">
        <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
          <Panel title="Top 5 AI agent tokens on Base" block={tables.aiAgents} now={now}>
            {(rows) => <TokenTable rows={rows} caption="Top 5 AI agent tokens on Base by market cap" />}
          </Panel>
          <Panel title="Top 5 gainers, Base ecosystem" block={tables.gainers} now={now}>
            {(rows) => <TokenTable rows={rows} caption="Top 5 Base ecosystem gainers over 24h" />}
          </Panel>
          <Panel title="Top 5 losers, Base ecosystem" block={tables.losers} now={now}>
            {(rows) => <TokenTable rows={rows} caption="Top 5 Base ecosystem losers over 24h" />}
          </Panel>
        </div>
      </Group>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-6">
        <Group title="Protocols">
          <div className="border border-line">
            <Panel title="Top 10 Base protocols by Base TVL" block={tables.protocols} now={now}>
              {(rows) => <ProtocolTable rows={rows} caption="Top 10 Base protocols by Base TVL" />}
            </Panel>
          </div>
        </Group>
        <Group title="RWA">
          <div className="border border-line">
            <Panel title="Top 5 RWA protocols on Base" block={tables.rwa} now={now}>
              {(rows) => <ProtocolTable rows={rows} caption="Top 5 RWA protocols by Base TVL" />}
            </Panel>
          </div>
        </Group>
      </div>
    </section>
  )
}
