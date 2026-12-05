import type { Hex } from 'viem'
import { base } from 'viem/chains'

/** Base Builder Code for basedbuddy.dev. Public, so no env var. */
export const BUILDER_CODE = 'bc_4m342dyb'

/** ERC-8021 data suffix for BUILDER_CODE: code bytes, code length, schema 0, then the 8021 marker. */
export const BUILDER_CODE_SUFFIX: Hex = '0x62635f346d3334326479620b0080218021802180218021802180218021'

/** The suffix to append for a chain. Only Base mainnet is attributed. */
export function builderCodeSuffixFor(chainId: number | undefined): Hex | undefined {
  return chainId === base.id ? BUILDER_CODE_SUFFIX : undefined
}
