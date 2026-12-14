'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyContract({ address }: { address: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex max-w-full items-center gap-3 border border-line bg-panel px-4 py-3">
      <code className="min-w-0 break-all font-mono text-xs tracking-[0.04em] text-fg">
        {address}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Contract address copied' : 'Copy contract address'}
        className="shrink-0 text-dim transition-colors hover:text-brand focus-visible:text-brand"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
      </button>
    </div>
  )
}
