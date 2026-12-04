'use client'

import { useState } from 'react'
import type { Hash } from 'viem'
import { usePublicClient, useWriteContract } from 'wagmi'
import { GM_CHAIN_ID } from '@/lib/gm-config'
import { describeError, type FriendlyError } from './errors'

/** Sends a contract write and waits for the receipt. Resolves to null on success. */
export function useContractTx() {
  const { mutateAsync: write } = useWriteContract()
  const client = usePublicClient({ chainId: GM_CHAIN_ID })
  const [pending, setPending] = useState(false)

  async function send(run: (writeContract: typeof write) => Promise<Hash>): Promise<FriendlyError | null> {
    setPending(true)
    try {
      const hash = await run(write)
      if (!client) throw new Error('Base client unavailable')
      const receipt = await client.waitForTransactionReceipt({ hash })
      if (receipt.status !== 'success') {
        return { kind: 'other', message: 'That did not go through. Give it another try.' }
      }
      return null
    } catch (error) {
      return describeError(error)
    } finally {
      setPending(false)
    }
  }

  return { send, pending }
}
