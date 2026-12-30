/** Claude Code–style spacing: tight, even, no oversized padding. */
export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 40,
} as const;

/** Small radii only — no pills, no soft cards. */
export const radius = {
  sm: 4,
  md: 6,
  lg: 8,
} as const;

export type SpaceToken = keyof typeof space;
export type RadiusToken = keyof typeof radius;
