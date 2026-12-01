/** Game item pages follow the existing /offchain/<slug> pattern. */
export const BASE_IQ_PATH = '/offchain/base-iq'
export const SITE_URL = 'https://basedbuddy.dev'

export const shareUrl = (roundId: string) =>
  `${SITE_URL}${BASE_IQ_PATH}/share/${roundId}`

export const cardPath = (roundId: string) =>
  `/api/base-iq/card?round=${encodeURIComponent(roundId)}`
