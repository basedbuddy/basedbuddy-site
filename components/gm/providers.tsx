'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { base } from 'viem/chains'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { BASE_RPC_URL } from '@/lib/gm-config'

export const gmWagmiConfig = createConfig({
  chains: [base],
  connectors: [injected({ target: 'coinbaseWallet' }), injected()],
  transports: { [base.id]: http(BASE_RPC_URL) },
  multiInjectedProviderDiscovery: false,
  ssr: true,
})

declare module 'wagmi' {
  interface Register {
    config: typeof gmWagmiConfig
  }
}

export function GmProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { refetchOnWindowFocus: false, staleTime: 15_000 } },
      }),
  )

  return (
    <WagmiProvider config={gmWagmiConfig}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}
