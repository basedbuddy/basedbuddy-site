import { renderOgImage } from '@/lib/og-image'

export const alt = 'Based Buddy: From the Patch to OnChain.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return renderOgImage()
}
