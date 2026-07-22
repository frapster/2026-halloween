/**
 * POC tunables — change here, not scattered through the app.
 */
export const CONFIG = {
  /** Running window size for GPS coordinate averaging */
  GPS_WINDOW_SIZE: 5,

  /** How often to sample geolocation while hunting (ms) */
  GPS_SAMPLE_MS: 1000,

  /** Drop count bounds when a house has no override */
  DEFAULT_DROP_MIN: 1,
  DEFAULT_DROP_MAX: 3,

  /** Rarity → drop weight (higher = more common in rolls) */
  RARITY_DROP_WEIGHT: {
    common: 50,
    uncommon: 30,
    rare: 15,
    legendary: 5,
  } as const,

  /** Rarity → badge scoring weight (Σ per tag) */
  RARITY_BADGE_WEIGHT: {
    common: 1,
    uncommon: 2,
    rare: 4,
    legendary: 8,
  } as const,

  /** Stub API artificial latency (ms) */
  STUB_DELAY_MS: 180,
} as const
