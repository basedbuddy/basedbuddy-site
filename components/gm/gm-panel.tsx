'use client'

import { Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSwitchChain } from 'wagmi'
import {
  BUDDY_GM_ADDRESS,
  GM_CHAIN_ID,
  buddyGmAbi,
  canGm,
  msUntilNextUtcDay,
  tweetUrl,
  type CardModel,
  type Player,
} from '@/lib/gm-config'
import { cn } from '@/lib/utils'
import { ConnectWallet, ghostButton, primaryButton } from './connect-wallet'
import { describeError } from './errors'
import { ScaledCard } from './scaled-card'
import { useContractTx } from './use-contract-tx'

const bigButton = 'h-14 min-w-56 px-8 text-lg'

function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const parts = [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
  return parts.map((part) => String(part).padStart(2, '0')).join(':')
}

function Countdown() {
  const [remaining, setRemaining] = useState(() => msUntilNextUtcDay())
  useEffect(() => {
    const timer = setInterval(() => setRemaining(msUntilNextUtcDay()), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="flex flex-col gap-1">
      <p className="font-mono text-sm tracking-[0.08em] text-fg">
        {'Next GM in '}
        <span className="tabular-nums text-brand">{formatCountdown(remaining)}</span>
      </p>
      <p className="text-xs text-dim">Resets at 00:00 UTC</p>
    </div>
  )
}

export function GmPanel({
  address,
  onBase,
  player,
  model,
  today,
  onConfirmed,
}: {
  address: `0x${string}` | undefined
  onBase: boolean
  player: Player | undefined
  model: CardModel
  today: number
  onConfirmed: () => Promise<void> | void
}) {
  const tx = useContractTx()
  const switchChain = useSwitchChain()
  const [notice, setNotice] = useState<string | null>(null)

  async function sayGm() {
    setNotice(null)
    const failure = await tx.send((write) =>
      write({
        address: BUDDY_GM_ADDRESS,
        abi: buddyGmAbi,
        functionName: 'gm',
        chainId: GM_CHAIN_ID,
      }),
    )
    if (!failure || failure.kind === 'already') {
      await onConfirmed()
      return
    }
    setNotice(failure.message)
  }

  let action: React.ReactNode
  if (!address) {
    action = <ConnectWallet align="start" />
  } else if (!onBase) {
    action = (
      <button
        type="button"
        className={cn(primaryButton, bigButton)}
        disabled={switchChain.isPending}
        onClick={() =>
          switchChain.mutate(
            { chainId: GM_CHAIN_ID },
            { onError: (error) => setNotice(describeError(error).message) },
          )
        }
      >
        {switchChain.isPending && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
        Switch to Base
      </button>
    )
  } else if (!player) {
    action = <div className={cn('animate-pulse bg-line/70', bigButton)} aria-label="Loading your GM" />
  } else if (tx.pending) {
    action = (
      <button type="button" disabled className={cn(primaryButton, bigButton)}>
        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        Confirming...
      </button>
    )
  } else if (canGm(player, today)) {
    action = (
      <button type="button" onClick={sayGm} className={cn(primaryButton, bigButton)}>
        GM 🟦
      </button>
    )
  } else {
    action = (
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="button" disabled className={cn(ghostButton, bigButton, 'opacity-100')}>
          {"GM'd today"}
        </button>
        <Countdown />
      </div>
    )
  }

  const showShare = Boolean(address && player && player.gmCount >= 1)

  return (
    <section aria-labelledby="gm-heading" className="mt-14 md:mt-16">
      <h2 id="gm-heading" className="sr-only">
        Your GM
      </h2>
      <ScaledCard
        model={model}
        label={`GM card. Current streak ${model.current} days, best streak ${model.best}, total GMs ${model.total}. ${model.pill}.`}
      />

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          {action}
          {notice && (
            <p role="status" className="text-sm text-dim">
              {notice}
            </p>
          )}
        </div>
        {showShare && address && player && (
          <a
            href={tweetUrl(address, player, today)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ghostButton, 'h-14 px-6')}
          >
            Share on X
          </a>
        )}
      </div>
    </section>
  )
}
