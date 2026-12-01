'use client'

import { useId, useRef, useState } from 'react'
import { PixelCharacter } from '@/components/base-wrapped/pixel-character'
import { WrappedResultView } from '@/components/base-wrapped/wrapped-result'
import {
  DEFAULT_PERIOD,
  ERROR_MESSAGES,
  PERIODS,
  isWallet,
  noActivityMessage,
  periodLabel,
  type LookupResponse,
  type Period,
  type WrappedResult,
} from '@/lib/base-wrapped/shared'
import { cn } from '@/lib/utils'

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; result: WrappedResult }

function messageForStatus(status: number) {
  if (status === 400) return ERROR_MESSAGES.invalid
  if (status === 429) return ERROR_MESSAGES.rateLimited
  if (status === 503) return ERROR_MESSAGES.busy
  return ERROR_MESSAGES.generic
}

export function BaseWrappedApp() {
  const [wallet, setWallet] = useState('')
  const [period, setPeriod] = useState<Period>(DEFAULT_PERIOD)
  const [state, setState] = useState<State>({ status: 'idle' })
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const errorId = useId()

  async function reveal(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = wallet.trim()
    if (!isWallet(trimmed)) {
      setState({ status: 'error', message: ERROR_MESSAGES.invalid })
      inputRef.current?.focus()
      return
    }

    setState({ status: 'loading' })
    try {
      const params = new URLSearchParams({ wallet: trimmed, period })
      const response = await fetch(`/api/base-wrapped/lookup?${params}`, {
        cache: 'no-store',
      })
      if (!response.ok) {
        setState({ status: 'error', message: messageForStatus(response.status) })
        return
      }
      const data = (await response.json()) as LookupResponse
      if ('noActivity' in data) {
        setState({ status: 'error', message: noActivityMessage(data.period) })
        return
      }
      setState({ status: 'done', result: data })
    } catch {
      setState({ status: 'error', message: ERROR_MESSAGES.generic })
    }
  }

  function reset() {
    setState({ status: 'idle' })
    setWallet('')
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  if (state.status === 'done') {
    return <WrappedResultView result={state.result} onReset={reset} />
  }

  if (state.status === 'loading') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mt-10 flex max-w-4xl flex-col items-center gap-6 border border-line bg-panel px-6 py-14 md:py-20"
      >
        <div className="animate-pulse motion-reduce:animate-none">
          <PixelCharacter tier="rookie" cell={6} />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-dim">
          Counting your days on Base...
        </p>
      </div>
    )
  }

  const error = state.status === 'error' ? state.message : null

  return (
    <form
      onSubmit={reveal}
      noValidate
      className="mt-10 flex max-w-4xl flex-col gap-8 border border-line bg-panel p-6 md:p-10"
    >
      <div className="flex flex-col gap-3">
        <label
          htmlFor={inputId}
          className="font-mono text-xs uppercase tracking-[0.16em] text-dim"
        >
          Wallet address
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="0x... wallet address"
          value={wallet}
          onChange={(event) => setWallet(event.target.value)}
          aria-invalid={error === ERROR_MESSAGES.invalid}
          aria-describedby={error ? errorId : undefined}
          className="w-full border border-line bg-background px-4 py-4 font-mono text-base text-fg outline-none transition-colors placeholder:text-dim focus:border-brand"
        />
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="font-mono text-xs uppercase tracking-[0.16em] text-dim">
          Period
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {PERIODS.map((option) => {
            const selected = option === period
            return (
              <label
                key={option}
                className={cn(
                  'cursor-pointer border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors has-[:focus-visible]:border-brand',
                  selected
                    ? 'border-brand bg-brand text-white'
                    : 'border-line text-fg hover:border-brand hover:text-brand',
                )}
              >
                <input
                  type="radio"
                  name="period"
                  value={option}
                  checked={selected}
                  onChange={() => setPeriod(option)}
                  className="sr-only"
                />
                {periodLabel(option)}
              </label>
            )
          })}
        </div>
      </fieldset>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="border-l-2 border-brand bg-brand/[0.06] px-4 py-3 text-sm leading-relaxed text-fg"
        >
          {error}
        </p>
      )}

      <div>
        <button
          type="submit"
          className="inline-flex items-center gap-2.5 bg-brand px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
        >
          Reveal my Wrapped
        </button>
      </div>
    </form>
  )
}
