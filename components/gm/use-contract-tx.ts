'use client'

import { useState } from 'react'
import { BaseError, ContractFunctionRevertedError, type Hash } from 'viem'
import { usePublicClient, useWriteContract } from 'wagmi'
import { builderCodeSuffixFor } from '@/lib/builder-code'
import { GM_CHAIN_ID } from '@/lib/gm-config'
import { describeError, type FriendlyError } from './errors'

/**
 * True when a failed attributed write could have been caused by the wallet refusing the data
 * suffix. Cancels, reverts, missing funds and missing wallets fail the same way without it.
 */
function mayRetryWithoutSuffix(error: unknown) {
  if (describeError(error).kind !== 'other') return false
  if (error instanceof BaseError && error.walk((cause) => cause instanceof ContractFunctionRevertedError)) {
    return false
  }
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error ?? '')
  return !/execution reverted|insufficient funds|provider not found|ProviderNotFound|ConnectorNotConnected|ChainMismatch/i.test(
    text,
  )
}

/** Sends a contract write and waits for the receipt. Resolves to null on success. */
export function useContractTx() {
  const { mutateAsync: writeContract } = useWriteContract()
  const client = usePublicClient({ chainId: GM_CHAIN_ID })
  const [pending, setPending] = useState(false)

  /** Adds the Base Builder Code suffix on Base mainnet. Attribution never blocks the write. */
  const write = (async (args: Parameters<typeof writeContract>[0]) => {
    const dataSuffix = builderCodeSuffixFor(args.chainId)
    if (!dataSuffix) return writeContract(args)
    try {
      return await writeContract({ ...args, dataSuffix })
    } catch (error) {
      if (!mayRetryWithoutSuffix(error)) throw error
      return writeContract(args)
    }
  }) as typeof writeContract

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
