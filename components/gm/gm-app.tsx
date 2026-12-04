'use client'

import { useEffect, useRef } from 'react'
import { useConnection } from 'wagmi'
import { GM_CHAIN_ID, cardModel } from '@/lib/gm-config'
import { Badges } from './badges'
import { ConnectWallet } from './connect-wallet'
import { GmPanel } from './gm-panel'
import { Leaderboard } from './leaderboard'
import { GmProviders } from './providers'
import { StatsStrip } from './stats-strip'
import {
  registerGm,
  useBadgeState,
  useBasename,
  useBoard,
  usePlayer,
  useTotals,
  useUtcDay,
} from './use-gm-data'

function GmExperience({ header }: { header: React.ReactNode }) {
  const { address: connected, chainId, status } = useConnection()
  const address = status === 'connected' ? connected : undefined
  const onBase = chainId === GM_CHAIN_ID
  const today = useUtcDay()

  const totals = useTotals()
  const playerQuery = usePlayer(address)
  const badgeQuery = useBadgeState(address)
  const board = useBoard(address)
  const basename = useBasename(address)
  const player = playerQuery.player
  const { mutate: refreshBoard } = board

  const registered = useRef<string | null>(null)
  const hasGms = Boolean(player && player.gmCount > 0)
  useEffect(() => {
    if (!address || !hasGms || registered.current === address) return
    registered.current = address
    void registerGm(address).then(() => refreshBoard())
  }, [address, hasGms, refreshBoard])

  const model = address
    ? cardModel(address, player ?? null, today, undefined, basename.data ?? null)
    : cardModel(null, null, today, 'Connect to start')

  async function refreshAfterGm() {
    await Promise.all([playerQuery.refetch(), badgeQuery.refetch(), totals.refetch()])
    if (address) await registerGm(address)
    await board.mutate()
  }

  async function refreshAfterClaim() {
    await Promise.all([badgeQuery.refetch(), totals.refetch()])
  }

  const [totalGms, badgesMinted] = totals.data ?? []

  return (
    <>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        {header}
        <div className="md:pb-1">
          <ConnectWallet align="end" />
        </div>
      </div>

      <StatsStrip
        totalGms={totalGms}
        players={board.data?.playerCount}
        badges={badgesMinted}
        playersUnavailable={Boolean(board.error) && !board.data}
      />

      <GmPanel
        address={address}
        onBase={onBase}
        player={player}
        model={model}
        today={today}
        onConfirmed={refreshAfterGm}
      />

      <Badges
        address={address}
        onBase={onBase}
        bestStreak={player?.bestStreak ?? 0}
        state={badgeQuery.data}
        loading={badgeQuery.isPending || playerQuery.isPending}
        onClaimed={refreshAfterClaim}
      />

      <Leaderboard
        data={board.data}
        error={board.error}
        loading={board.isLoading && !board.data}
        address={address}
        onRetry={() => board.mutate()}
      />
    </>
  )
}

export function GmApp({ header }: { header: React.ReactNode }) {
  return (
    <GmProviders>
      <GmExperience header={header} />
    </GmProviders>
  )
}
