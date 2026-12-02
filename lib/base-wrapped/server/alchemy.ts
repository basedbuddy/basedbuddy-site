import 'server-only'

import { MAX_PAGES, type Period } from '../shared'
import { periodRange } from './stats'

const REQUEST_TIMEOUT_MS = 15000
const RETRY_DELAYS_MS = [400, 1200]
const BASE_GENESIS_SECONDS = 1686789347
const SECONDS_PER_BLOCK = 2
/** One day of Base blocks, added on each side because block numbers are estimated from time. */
const BLOCK_MARGIN = 43200

/** Error whose message never contains the RPC URL, the key or the request body. */
export class AlchemyError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AlchemyError'
  }
}

export type WalletTx = {
  hash: string
  timestamp: string
  to: string | null
  zeroValue: boolean
}

export type CallCounter = { calls: number }

type AssetTransfer = {
  hash?: string
  to?: string | null
  blockNum?: string
  value?: number | null
  metadata?: { blockTimestamp?: string }
  rawContract?: { address?: string | null }
}

type TransfersResult = { transfers?: AssetTransfer[]; pageKey?: string }

export function isAlchemyConfigured() {
  return Boolean(process.env.ALCHEMY_API_KEY)
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function alchemyRpc<T>(method: string, params: unknown[], counter: CallCounter): Promise<T> {
  const url = `https://base-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
  const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })

  for (let attempt = 0; ; attempt++) {
    let response: Response
    counter.calls += 1
    try {
      response = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body,
        cache: 'no-store',
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })
    } catch {
      throw new AlchemyError('Alchemy request failed')
    }

    const retryable = response.status === 429 || response.status >= 500
    if (retryable && attempt < RETRY_DELAYS_MS.length) {
      await sleep(RETRY_DELAYS_MS[attempt])
      continue
    }
    if (!response.ok) throw new AlchemyError(`Alchemy ${response.status}`)

    let payload: { result?: T; error?: { code?: number } }
    try {
      payload = await response.json()
    } catch {
      throw new AlchemyError('Alchemy request failed')
    }
    if (payload.error || payload.result === undefined) {
      throw new AlchemyError(
        payload.error?.code ? `Alchemy error ${payload.error.code}` : 'Alchemy request failed',
      )
    }
    return payload.result
  }
}

const toHex = (block: number) => `0x${Math.max(0, block).toString(16)}`

function estimateBlock(unixSeconds: number) {
  return Math.floor((unixSeconds - BASE_GENESIS_SECONDS) / SECONDS_PER_BLOCK)
}

function blockRange(period: Period) {
  const { start, end } = periodRange(period)
  if (start === null || end === null) return { fromBlock: '0x0', toBlock: 'latest' }
  const fromBlock = toHex(estimateBlock(start / 1000) - BLOCK_MARGIN)
  const endBlock = estimateBlock(end / 1000) + BLOCK_MARGIN
  const latestEstimate = estimateBlock(Date.now() / 1000)
  const toBlock = endBlock >= latestEstimate ? 'latest' : toHex(endBlock)
  return { fromBlock, toBlock }
}

function transferParams(wallet: string, extra: Record<string, unknown>) {
  return {
    fromAddress: wallet,
    category: ['external'],
    excludeZeroValue: false,
    withMetadata: true,
    ...extra,
  }
}

/** Sent transactions for the period, newest first, capped at MAX_PAGES pages. */
export async function fetchSentTransactions(
  wallet: string,
  period: Period,
  counter: CallCounter,
) {
  const { fromBlock, toBlock } = blockRange(period)
  const seen = new Set<string>()
  const transactions: WalletTx[] = []
  let pageKey: string | undefined
  let pages = 0

  do {
    const result = await alchemyRpc<TransfersResult>(
      'alchemy_getAssetTransfers',
      [
        transferParams(wallet, {
          order: 'desc',
          maxCount: '0x3e8',
          fromBlock,
          toBlock,
          ...(pageKey ? { pageKey } : {}),
        }),
      ],
      counter,
    )
    pages += 1

    for (const transfer of result.transfers ?? []) {
      const hash = transfer.hash?.toLowerCase()
      const timestamp = transfer.metadata?.blockTimestamp
      if (!hash || !timestamp || seen.has(hash)) continue
      seen.add(hash)
      transactions.push({
        hash,
        timestamp,
        to: transfer.to?.toLowerCase() ?? null,
        zeroValue: !transfer.value,
      })
    }

    pageKey = result.pageKey || undefined
  } while (pageKey && pages < MAX_PAGES)

  return { transactions, truncated: Boolean(pageKey) }
}

/** Contracts of ERC20 tokens the wallet sent or received in the period, one page in each direction. */
export async function fetchTokenContracts(
  wallet: string,
  period: Period,
  counter: CallCounter,
) {
  const { fromBlock, toBlock } = blockRange(period)
  const base = {
    category: ['erc20'],
    order: 'desc',
    maxCount: '0x3e8',
    withMetadata: false,
    excludeZeroValue: false,
    fromBlock,
    toBlock,
  }
  const results = await Promise.all([
    alchemyRpc<TransfersResult>(
      'alchemy_getAssetTransfers',
      [{ ...base, fromAddress: wallet }],
      counter,
    ),
    alchemyRpc<TransfersResult>(
      'alchemy_getAssetTransfers',
      [{ ...base, toAddress: wallet }],
      counter,
    ),
  ])

  const contracts = new Set<string>()
  for (const result of results) {
    for (const transfer of result.transfers ?? []) {
      const address = transfer.rawContract?.address
      if (typeof address === 'string' && address) contracts.add(address.toLowerCase())
    }
  }
  return contracts
}

/** Unix milliseconds of the wallet's first sent transaction, or null when it has none. */
export async function fetchFirstActivity(wallet: string, counter: CallCounter) {
  const result = await alchemyRpc<TransfersResult>(
    'alchemy_getAssetTransfers',
    [
      transferParams(wallet, {
        order: 'asc',
        maxCount: '0x1',
        fromBlock: '0x0',
        toBlock: 'latest',
      }),
    ],
    counter,
  )
  const ms = Date.parse(result.transfers?.[0]?.metadata?.blockTimestamp ?? '')
  return Number.isFinite(ms) ? ms : null
}
