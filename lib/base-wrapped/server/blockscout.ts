import 'server-only'

import { MAX_PAGES } from '../shared'

const TX_BASE = 'https://api.blockscout.com/8453/api/v2/addresses'
const RPC_BASE = 'https://api.blockscout.com/v2/api'
const REQUEST_TIMEOUT_MS = 15000

export type BlockscoutTx = {
  timestamp: string
  status: string | null
  method: string | null
  to: { hash: string; is_contract: boolean | null; name: string | null } | null
}

type TxPage = {
  items?: BlockscoutTx[]
  next_page_params?: Record<string, string | number | null> | null
}

export function isBlockscoutConfigured() {
  return Boolean(process.env.BLOCKSCOUT_API_KEY)
}

async function getJson<T>(url: URL): Promise<T> {
  url.searchParams.set('apikey', process.env.BLOCKSCOUT_API_KEY!)
  const response = await fetch(url, {
    headers: { accept: 'application/json' },
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  if (!response.ok) {
    throw new Error(`Blockscout ${response.status} for ${url.pathname}`)
  }
  return (await response.json()) as T
}

/**
 * Pages through the wallet's sent transactions, newest first.
 * `onCall` runs after every Blockscout request so credits can be tracked.
 */
export async function fetchSentTransactions(
  wallet: string,
  stopBefore: number | null,
  onCall: () => Promise<void>,
) {
  const transactions: BlockscoutTx[] = []
  let nextParams: TxPage['next_page_params'] = null
  let pages = 0
  let truncated = false

  while (true) {
    const url = new URL(`${TX_BASE}/${wallet}/transactions`)
    url.searchParams.set('filter', 'from')
    for (const [key, value] of Object.entries(nextParams ?? {})) {
      if (value !== null && value !== undefined) url.searchParams.set(key, String(value))
    }

    const page = await getJson<TxPage>(url)
    pages += 1
    await onCall()

    const items = page.items ?? []
    transactions.push(...items)

    nextParams = page.next_page_params ?? null
    if (!nextParams || items.length === 0) break

    const oldest = items[items.length - 1]
    if (stopBefore !== null && Date.parse(oldest.timestamp) < stopBefore) break

    if (pages >= MAX_PAGES) {
      truncated = true
      break
    }
  }

  return { transactions, truncated }
}

type TxListResponse = { result?: { timeStamp?: string }[] | string }

/** Unix milliseconds of the wallet's first transaction, or null when unknown. */
export async function fetchFirstActivity(
  wallet: string,
  onCall: () => Promise<void>,
): Promise<number | null> {
  try {
    const url = new URL(RPC_BASE)
    url.searchParams.set('chain_id', '8453')
    url.searchParams.set('module', 'account')
    url.searchParams.set('action', 'txlist')
    url.searchParams.set('address', wallet)
    url.searchParams.set('startblock', '0')
    url.searchParams.set('endblock', '99999999')
    url.searchParams.set('page', '1')
    url.searchParams.set('offset', '1')
    url.searchParams.set('sort', 'asc')
    const data = await getJson<TxListResponse>(url)
    await onCall()
    const first = Array.isArray(data.result) ? data.result[0] : undefined
    const seconds = Number(first?.timeStamp)
    return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : null
  } catch (error) {
    console.error('[base-wrapped] first activity', error)
    return null
  }
}
