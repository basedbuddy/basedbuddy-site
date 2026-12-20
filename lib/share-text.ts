export const SHARE_HASHTAGS = '#Base #BasedBuddy'

type ShareParts = {
  headline: string
  question: string
  hashtags?: string
  link: string
}

/**
 * Headline plus one 🟦, the question, the hashtags, then the link, with
 * a blank line before the hashtags and before the link. The link is in the text so it always lands on its own line.
 */
export function shareText({ headline, question, hashtags = SHARE_HASHTAGS, link }: ShareParts) {
  return `${headline} 🟦\n${question}\n\n${hashtags}\n\n${link}`
}

export function xIntentUrl(parts: ShareParts) {
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText(parts))}`
}
