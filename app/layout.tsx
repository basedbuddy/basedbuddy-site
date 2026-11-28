import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Footer } from '@/components/site/footer'
import { Nav } from '@/components/site/nav'
import './globals.css'

const geist = localFont({
  src: [
    { path: './fonts/Geist-Regular.woff', weight: '400', style: 'normal' },
    { path: './fonts/Geist-Bold.woff', weight: '700', style: 'normal' },
  ],
  variable: '--font-geist',
  display: 'swap',
})

const geistMono = localFont({
  src: [{ path: './fonts/GeistMono-Medium.woff', weight: '500', style: 'normal' }],
  variable: '--font-geist-mono',
  display: 'swap',
})

const title = 'Based Buddy'
const description =
  'From the Patch to Onchain. Building and learning in public on Base.'

export const metadata: Metadata = {
  metadataBase: new URL('https://basedbuddy.dev'),
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://basedbuddy.dev',
    siteName: 'Based Buddy',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@Based_Buddy',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0A0B0D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} dark`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <Nav />
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col border-x border-line">
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
