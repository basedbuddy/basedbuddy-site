import { encodePacked, keccak256, parseAbi, stringToBytes } from 'viem'
import { namehash } from 'viem/ens'

/** Basenames L2 Resolver on Base mainnet (chain id 8453). */
export const BASENAME_RESOLVER_ADDRESS = '0xC6d566A56A1aFf6508b41f6c90ff131615583BCD' as const

export const basenameResolverAbi = parseAbi([
  'function name(bytes32 node) view returns (string)',
])

/** 80002105 is the Base chain coin type. */
const BASE_REVERSE_NODE = namehash('80002105.reverse')

/** Reverse record node for an address on the Base resolver. */
export function basenameReverseNode(address: string) {
  const addressNode = keccak256(stringToBytes(address.toLowerCase().replace(/^0x/, '')))
  return keccak256(encodePacked(['bytes32', 'bytes32'], [BASE_REVERSE_NODE, addressNode]))
}

/** An empty string from the resolver means no Basename. */
export function cleanBasename(value: unknown) {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null
}

export const BASENAME_TTL_MS = 5 * 60 * 1000
