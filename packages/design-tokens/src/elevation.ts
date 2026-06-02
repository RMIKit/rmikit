/**
 * Material Design 3 Elevation System
 */

export const elevation = {
  0: 'none',
  1: '0px 1px 2px oklch(0 0 0 / 0.3), 0px 1px 3px 1px oklch(0 0 0 / 0.15)',
  2: '0px 1px 2px oklch(0 0 0 / 0.3), 0px 2px 6px 2px oklch(0 0 0 / 0.15)',
  3: '0px 4px 8px 3px oklch(0 0 0 / 0.15), 0px 1px 3px oklch(0 0 0 / 0.3)',
  4: '0px 6px 10px 4px oklch(0 0 0 / 0.15), 0px 2px 3px oklch(0 0 0 / 0.3)',
  5: '0px 8px 12px 6px oklch(0 0 0 / 0.15), 0px 4px 4px oklch(0 0 0 / 0.3)'
} as const

export function generateElevationCSS(): string {
  return `:root {
  --md-sys-elevation-0: ${elevation[0]};
  --md-sys-elevation-1: ${elevation[1]};
  --md-sys-elevation-2: ${elevation[2]};
  --md-sys-elevation-3: ${elevation[3]};
  --md-sys-elevation-4: ${elevation[4]};
  --md-sys-elevation-5: ${elevation[5]};
}
`
}
