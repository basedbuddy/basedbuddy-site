'use client'

import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useId, useState } from 'react'
import { useConnect, useConnection, useConnectors, useDisconnect, useSwitchChain } from 'wagmi'
import { GM_CHAIN_ID, shortAddress } from '@/lib/gm-config'
import { cn } from '@/lib/utils'
import { describeError } from './errors'
import { useBasename } from './use-gm-data'

export const primaryButton =
  'inline-flex h-11 items-center justify-center gap-2 bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand/85 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60'

export const ghostButton =
  'inline-flex h-11 items-center justify-center gap-2 border border-line bg-panel px-5 text-sm font-bold text-fg transition-colors hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60'

const connectorLabels: Record<string, { name: string; hint: string }> = {
  coinbaseWallet: { name: 'Coinbase Wallet', hint: 'Extension or in app browser' },
  injected: { name: 'Browser wallet', hint: 'MetaMask, Rabby and more' },
}

function TermsNote({ align }: { align: 'start' | 'end' }) {
  return (
    <p className={cn('mt-3 text-xs leading-relaxed text-dim', align === 'end' && 'md:text-right')}>
      {'By connecting you agree to the '}
      <Link href="/terms" className="text-fg underline decoration-line underline-offset-4 hover:text-brand">
        Terms
      </Link>
      {' and '}
      <Link href="/privacy" className="text-fg underline decoration-line underline-offset-4 hover:text-brand">
        Privacy Policy
      </Link>
    </p>
  )
}

export function ConnectWallet({
  align = 'end',
  showTerms = true,
}: {
  align?: 'start' | 'end'
  showTerms?: boolean
}) {
  const menuId = useId()
  const { address, chainId, status } = useConnection()
  const connectors = useConnectors()
  const connect = useConnect()
  const switchChain = useSwitchChain()
  const disconnect = useDisconnect()
  const basename = useBasename(status === 'connected' ? address : undefined)
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const alignClass = align === 'end' ? 'md:items-end' : 'items-start'

  if (status === 'reconnecting' || (status === 'connecting' && !connect.isPending)) {
    return (
      <div className={cn('flex flex-col', alignClass)}>
        <div className="h-11 w-40 animate-pulse bg-line/70" aria-label="Checking wallet" />
      </div>
    )
  }

  if (status === 'connected' && address) {
    const wrongNetwork = chainId !== GM_CHAIN_ID
    return (
      <div className={cn('flex flex-col', alignClass)}>
        <div className="flex flex-wrap items-center gap-2">
          {wrongNetwork ? (
            <button
              type="button"
              className={primaryButton}
              disabled={switchChain.isPending}
              onClick={() => {
                setMessage(null)
                switchChain.mutate(
                  { chainId: GM_CHAIN_ID },
                  { onError: (error) => setMessage(describeError(error).message) },
                )
              }}
            >
              {switchChain.isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              Switch to Base
            </button>
          ) : (
            <span
              title={address}
              className="inline-flex h-11 max-w-64 items-center gap-2 border border-line bg-panel px-4 font-mono text-sm text-fg"
            >
              <span aria-hidden="true" className="size-2 shrink-0 bg-brand" />
              <span className="truncate">{basename.data ?? shortAddress(address)}</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => disconnect.mutate()}
            className="h-11 px-3 font-mono text-xs uppercase tracking-[0.14em] text-dim transition-colors hover:text-brand"
          >
            Disconnect
          </button>
        </div>
        {message && (
          <p role="status" className="mt-3 text-sm text-dim">
            {message}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className={cn('relative flex flex-col', alignClass)}>
      <button
        type="button"
        className={primaryButton}
        aria-expanded={open}
        aria-controls={menuId}
        disabled={connect.isPending}
        onClick={() => {
          setMessage(null)
          setOpen((value) => !value)
        }}
      >
        {connect.isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {connect.isPending ? 'Connecting...' : 'Connect Wallet'}
      </button>

      {open && (
        <ul
          id={menuId}
          className="mt-2 w-full min-w-64 border border-line bg-panel md:w-72"
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false)
          }}
        >
          {connectors.map((connector) => {
            const info = connectorLabels[connector.id] ?? { name: connector.name, hint: '' }
            return (
              <li key={connector.uid} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  className="flex w-full flex-col items-start gap-0.5 px-4 py-3 text-left transition-colors hover:bg-brand/10 focus-visible:bg-brand/10"
                  onClick={() => {
                    setOpen(false)
                    connect.mutate(
                      { connector, chainId: GM_CHAIN_ID },
                      { onError: (error) => setMessage(describeError(error).message) },
                    )
                  }}
                >
                  <span className="text-sm font-bold text-fg">{info.name}</span>
                  {info.hint && <span className="text-xs text-dim">{info.hint}</span>}
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {message && (
        <p role="status" className="mt-3 text-sm text-dim">
          {message}
        </p>
      )}
      {showTerms && <TermsNote align={align} />}
    </div>
  )
}
