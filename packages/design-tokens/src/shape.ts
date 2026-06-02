/**
 * Material Design 3 Shape System
 */

export const shape = {
  none: '0px',
  extraSmall: '4px',
  small: '8px',
  medium: '12px',
  large: '16px',
  extraLarge: '28px',
  full: '9999px'
} as const

export function generateShapeCSS(): string {
  return `:root {
  --md-sys-shape-corner-none: ${shape.none};
  --md-sys-shape-corner-extra-small: ${shape.extraSmall};
  --md-sys-shape-corner-small: ${shape.small};
  --md-sys-shape-corner-medium: ${shape.medium};
  --md-sys-shape-corner-large: ${shape.large};
  --md-sys-shape-corner-extra-large: ${shape.extraLarge};
  --md-sys-shape-corner-full: ${shape.full};
}
`
}
