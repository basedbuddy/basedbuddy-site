'use client'

import { useEffect } from 'react'
import { BrandIcon } from '@/components/site/brand-icons'
import {
  TRUNCATED_LIMIT,
  cardPath,
  cardVersion,
  formatStreak,
  formatTxs,
  periodLabel,
  sharePath,
  shortAddress,
  tierName,
  topAppsText,
  tweetUrl,
  type WrappedResult,
} from '@/lib/base-wrapped/shared'

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5 border-t border-line pt-4">
      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
        {label}
      </dt>
      <dd className="text-xl font-bold tracking-[-0.02em] text-fg">{value}</dd>
    </div>
  )
}

export function WrappedResultView({
  result,
  onReset,
}: {
  result: WrappedResult
  onReset: () => void
}) {
  const card = cardPath(result.wallet, result.period, cardVersion(result))
  const share = sharePath(result.wallet, result.period)

  useEffect(() => {
    const image = new Image()
    image.decoding = 'async'
    image.src = card
    fetch(share, { credentials: 'omit' }).catch(() => {})
  }, [card, share])

  const apps = topAppsText(result)

  return (
    <div className="mt-10 max-w-4xl animate-fade-in">
      <h2 className="sr-only">
        Base Wrapped {periodLabel(result.period)} for {shortAddress(result.wallet)}
      </h2>
      <div className="border border-line bg-panel">
        <img
          src={card}
          alt={`Base Wrapped card: ${formatTxs(result)} transactions in ${periodLabel(result.period)}, tier ${tierName(result.tier)}`}
          width={1200}
          height={675}
          className="block aspect-[1200/675] h-auto w-full"
        />
      </div>
      {result.truncated && (
        <p className="mt-3 font-mono text-xs tracking-[0.1em] text-dim">
          Based on the latest {TRUNCATED_LIMIT.toLocaleString('en-US')} transactions.
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={tweetUrl(result)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 bg-brand px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
        >
          <BrandIcon name="x" className="size-3.5" />
          Share on X
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors hover:border-brand hover:text-brand"
        >
          Check another wallet
        </button>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
        <Stat label="Wallet" value={shortAddress(result.wallet)} />
        <Stat label="Period" value={periodLabel(result.period)} />
        <Stat label="Transactions" value={formatTxs(result)} />
        <Stat label="Tier" value={tierName(result.tier)} />
        <Stat label="Active days" value={result.activeDays.toLocaleString('en-US')} />
        <Stat label="Longest streak" value={formatStreak(result.longestStreak)} />
        <Stat label="Wallet age" value={result.walletAge ?? '-'} />
        <Stat label="Busiest month" value={result.busiestMonth ?? '-'} />
        <div className="col-span-2 md:col-span-4">
          <Stat label="Top apps" value={apps} />
        </div>
      </dl>
    </div>
  )
}
