/**
 * Base Wrapped tier thresholds. Change these numbers to retune the tiers.
 * A wallet that clears the day threshold for BASED but not the app threshold stays BRO.
 */
export const TIER_THRESHOLDS = {
  year: {
    broMinActiveDays: 20,
    basedMinActiveDays: 100,
    basedMinDistinctApps: 5,
  },
  allTime: {
    broMinActiveDays: 40,
    basedMinActiveDays: 200,
    basedMinDistinctApps: 8,
  },
} as const

export type Tier = 'rookie' | 'bro' | 'based'

export const TIER_NAMES: Record<Tier, string> = {
  rookie: 'BASE ROOKIE',
  bro: 'BASE BRO',
  based: 'BASED',
}

export function tierFor(
  activeDays: number,
  distinctApps: number,
  isAllTime: boolean,
): Tier {
  const rules = isAllTime ? TIER_THRESHOLDS.allTime : TIER_THRESHOLDS.year
  if (activeDays < rules.broMinActiveDays) return 'rookie'
  if (
    activeDays >= rules.basedMinActiveDays &&
    distinctApps >= rules.basedMinDistinctApps
  ) {
    return 'based'
  }
  return 'bro'
}
