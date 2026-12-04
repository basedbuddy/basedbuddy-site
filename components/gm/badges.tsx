'use client'

import { Check, Loader2, Lock } from 'lucide-react'
import { useState } from 'react'
import { useSwitchChain } from 'wagmi'
import {
  BADGE_TOKEN_URL,
  BUDDY_GM_BADGE_ADDRESS,
  GM_CHAIN_ID,
  buddyGmBadgeAbi,
  tiers,
  type Tier,
} from '@/lib/gm-config'
import { cn } from '@/lib/utils'
import { BuddyCharacter } from './buddy-character'
import { primaryButton } from './connect-wallet'
import { SectionTitle } from './section-title'
import { useContractTx } from './use-contract-tx'

type BadgeState = { claimable: boolean[]; claimed: boolean[] }

function progressLine(best: number, days: number) {
  const value = Math.min(best, days)
  return `${value} of ${days} ${days === 1 ? 'day' : 'days'}`
}

export function Badges({
  address,
  onBase,
  bestStreak,
  state,
  loading,
  onClaimed,
}: {
  address: `0x${string}` | undefined
  onBase: boolean
  bestStreak: number
  state: BadgeState | undefined
  loading: boolean
  onClaimed: () => Promise<void> | void
}) {
  const tx = useContractTx()
  const switchChain = useSwitchChain()
  const [activeTier, setActiveTier] = useState<number | null>(null)
  const [notice, setNotice] = useState<{ tone: 'success' | 'info'; text: string } | null>(null)

  async function claim(tier: number) {
    setNotice(null)
    setActiveTier(tier)
    const failure = await tx.send((write) =>
      write({
        address: BUDDY_GM_BADGE_ADDRESS,
        abi: buddyGmBadgeAbi,
        functionName: 'claim',
        args: [tier],
        chainId: GM_CHAIN_ID,
      }),
    )
    setActiveTier(null)
    if (!failure || failure.kind === 'already') {
      await onClaimed()
      if (!failure) {
        setNotice({
          tone: 'success',
          text: 'Badge claimed. It is soulbound, so it stays in your wallet.',
        })
      }
      return
    }
    setNotice({ tone: 'info', text: failure.message })
  }

  return (
    <section aria-labelledby="badges-heading" className="mt-20 md:mt-24">
      <SectionTitle id="badges-heading" eyebrow="4 TIERS" label="Badges" title="Earn your badges" />

      <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiers.map((info) => {
          const index = info.tier - 1
          const showLoading = Boolean(address) && loading
          const claimed = Boolean(address && state?.claimed[index])
          const claimable = Boolean(address && !claimed && state?.claimable[index])
          const locked = !claimed && !claimable

          return (
            <li key={info.tier}>
              <article
                className="flex h-full flex-col rounded-2xl border-[3px] bg-[#0b1020] p-3 md:p-4"
                style={{ borderColor: info.color }}
              >
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-lg font-bold leading-none text-[#ffffff] md:text-xl">GM</span>
                  <span
                    className="text-[10px] font-bold tracking-[0.08em] md:text-xs"
                    style={{ color: info.color }}
                  >
                    {`BADGE ${info.tier} OF 4`}
                  </span>
                </div>

                <div className="mt-3 flex aspect-[5/4] items-center justify-center rounded-xl border-2 border-[#2a3a66] bg-[#16203a]">
                  <BuddyCharacter
                    tier={info.tier as Tier}
                    size={110}
                    className={cn(
                      'h-auto w-[66px] transition-opacity sm:w-[88px] md:w-[110px]',
                      locked && 'opacity-35',
                    )}
                  />
                </div>

                <h3 className="mt-3 text-center text-base font-bold leading-tight tracking-[-0.02em] text-[#ffffff] md:text-2xl">
                  {info.name}
                </h3>
                <p
                  className="mt-1 text-center text-[11px] font-bold uppercase tracking-[0.06em] md:text-sm"
                  style={{ color: info.color }}
                >
                  {info.milestone}
                </p>
                <p className="mt-1 text-center text-[10px] text-[#8fa0cc] md:text-xs">
                  Based Buddy All Roads Lead to Base
                </p>

                <div className="mt-auto pt-4">
                  {showLoading ? (
                    <div className="h-10 animate-pulse bg-line/70" />
                  ) : claimed ? (
                    <p className="flex h-10 items-center justify-center gap-2 text-sm font-bold text-[#3ddc97]">
                      <Check className="size-4" aria-hidden="true" />
                      Claimed
                    </p>
                  ) : claimable ? (
                    onBase ? (
                      <button
                        type="button"
                        className={cn(primaryButton, 'h-10 w-full px-3')}
                        disabled={tx.pending}
                        onClick={() => claim(info.tier)}
                      >
                        {activeTier === info.tier && (
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        )}
                        {activeTier === info.tier ? 'Confirming...' : 'Claim badge'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className={cn(primaryButton, 'h-10 w-full px-3')}
                        disabled={switchChain.isPending}
                        onClick={() => switchChain.mutate({ chainId: GM_CHAIN_ID })}
                      >
                        Switch to Base
                      </button>
                    )
                  ) : (
                    <p className="flex h-10 items-center justify-center gap-1.5 font-mono text-xs tracking-[0.08em] text-[#8fa0cc]">
                      <Lock className="size-3.5" aria-hidden="true" />
                      {progressLine(address ? bestStreak : 0, info.days)}
                    </p>
                  )}
                </div>
              </article>
            </li>
          )
        })}
      </ul>

      {notice && (
        <p
          role="status"
          className={cn('mt-5 text-sm', notice.tone === 'success' ? 'text-fg' : 'text-dim')}
        >
          {notice.text}
          {notice.tone === 'success' && (
            <>
              {' '}
              <a
                href={BADGE_TOKEN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
              >
                View on Basescan
              </a>
            </>
          )}
        </p>
      )}
      <p className="mt-5 text-sm text-dim">
        Badges are soulbound and fully onchain. They cannot be transferred or sold.
      </p>
    </section>
  )
}
