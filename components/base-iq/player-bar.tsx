'use client'

import { BrandIcon } from '@/components/site/brand-icons'
import type { MePayload } from '@/lib/base-iq/types'
import { PlayerAvatar } from './player-avatar'

export function SignInButton({
  onSignIn,
  busy,
}: {
  onSignIn: () => void
  busy: boolean
}) {
  return (
    <button
      type="button"
      onClick={onSignIn}
      disabled={busy}
      className="inline-flex items-center gap-2.5 border border-line bg-panel px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors hover:border-brand hover:text-brand focus-visible:border-brand focus-visible:text-brand disabled:opacity-60"
    >
      <BrandIcon name="x" className="size-3.5" />
      {busy ? 'Opening X' : 'Sign in with X'}
    </button>
  )
}

export function PlayerBar({
  me,
  loading,
  signingIn,
  onSignIn,
  onSignOut,
}: {
  me: MePayload | undefined
  loading: boolean
  signingIn: boolean
  onSignIn: () => void
  onSignOut: () => void
}) {
  if (loading) {
    return (
      <div
        aria-hidden="true"
        className="h-[46px] w-52 animate-pulse border border-line bg-panel"
      />
    )
  }

  if (!me?.signedIn) return <SignInButton onSignIn={onSignIn} busy={signingIn} />

  return (
    <div className="inline-flex items-center gap-3 border border-line bg-panel py-2 pl-2 pr-4">
      <PlayerAvatar src={me.avatar} handle={me.handle} size={30} />
      <a
        href={me.handle ? `https://x.com/${me.handle}` : undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-bold text-fg transition-colors hover:text-brand"
      >
        @{me.handle ?? 'player'}
      </a>
      <span aria-hidden="true" className="h-4 w-px bg-line" />
      <button
        type="button"
        onClick={onSignOut}
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim transition-colors hover:text-fg"
      >
        Sign out
      </button>
    </div>
  )
}
