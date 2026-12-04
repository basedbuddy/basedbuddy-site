import { BaseError, UserRejectedRequestError } from 'viem'

export const REJECTED_MESSAGE = "No problem, try again when you're ready."

export type FriendlyError =
  | { kind: 'rejected'; message: string }
  | { kind: 'already'; message: string }
  | { kind: 'other'; message: string }

function errorText(error: unknown) {
  if (error instanceof BaseError) {
    return [error.name, error.shortMessage, error.details, error.message].join(' ')
  }
  if (error instanceof Error) return `${error.name} ${error.message}`
  return String(error ?? '')
}

export function describeError(error: unknown): FriendlyError {
  const rejected =
    error instanceof BaseError &&
    Boolean(error.walk((cause) => cause instanceof UserRejectedRequestError))
  const text = errorText(error)

  if (rejected || /user (rejected|denied)|rejected the request|request rejected/i.test(text)) {
    return { kind: 'rejected', message: REJECTED_MESSAGE }
  }
  if (/already gm|already claimed/i.test(text)) {
    return { kind: 'already', message: 'Already done. Refreshing your stats.' }
  }
  if (/ProviderNotFound|provider not found/i.test(text)) {
    return {
      kind: 'other',
      message: 'No wallet found in this browser. Try Coinbase Wallet, MetaMask or Rabby.',
    }
  }
  if (/insufficient funds/i.test(text)) {
    return {
      kind: 'other',
      message: 'This wallet needs a little ETH on Base to cover gas.',
    }
  }
  return { kind: 'other', message: 'That did not go through. Give it another try.' }
}
