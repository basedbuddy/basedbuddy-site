// Verified Base contract addresses and their display names. More verified addresses get added here over time.
export const KNOWN_APPS: Readonly<Record<string, string>> = {
  '0x2626664c2603336e57b271c5c0b26f421741e481': 'Uniswap',
  '0x198ef79f1f515f02dfe9e3115ed9fc07183f02fc': 'Uniswap',
  '0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24': 'Uniswap',
  '0x0000000000000068f116a894984e2db1123eb395': 'OpenSea',
  '0x00000000000000adc04c56bf30ac9d3c0aaf14dc': 'OpenSea',
  '0x4ccb0bb02fcaba27e82a56646e81d8c5bc4119a5': 'Basenames',
  '0x09aea4b2242abc8bb4bb78d537a67a245a7bec64': 'Across',
}

// Shared infrastructure contracts that are never counted as apps.
export const IGNORED_ADDRESSES: ReadonlySet<string> = new Set([
  '0x000000000022d473030f116ddee9f6b43ac78ba3',
  '0x4200000000000000000000000000000000000006',
])
