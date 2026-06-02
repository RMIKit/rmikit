/**
 * Material Design 3 Color Tokens
 * Using OKLCH color space for better perceptual uniformity
 */

export interface ColorTokens {
  // Primary colors
  primary: string
  onPrimary: string
  primaryContainer: string
  onPrimaryContainer: string

  // Secondary colors
  secondary: string
  onSecondary: string
  secondaryContainer: string
  onSecondaryContainer: string

  // Tertiary colors
  tertiary: string
  onTertiary: string
  tertiaryContainer: string
  onTertiaryContainer: string

  // Error colors
  error: string
  onError: string
  errorContainer: string
  onErrorContainer: string

  // Surface colors
  surface: string
  onSurface: string
  surfaceVariant: string
  onSurfaceVariant: string
  surfaceContainerLowest: string
  surfaceContainerLow: string
  surfaceContainer: string
  surfaceContainerHigh: string
  surfaceContainerHighest: string

  // Background colors
  background: string
  onBackground: string

  // Outline colors
  outline: string
  outlineVariant: string

  // Other
  shadow: string
  scrim: string
  inverseSurface: string
  inverseOnSurface: string
  inversePrimary: string
}

/**
 * Light theme color tokens (Material Design 3 default)
 */
export const lightColorTokens: ColorTokens = {
  // Primary - Purple
  primary: 'oklch(0.515 0.177 286.75)',
  onPrimary: 'oklch(1 0 0)',
  primaryContainer: 'oklch(0.933 0.066 292.71)',
  onPrimaryContainer: 'oklch(0.288 0.14 285.75)',

  // Secondary - Purple variant
  secondary: 'oklch(0.544 0.088 286.96)',
  onSecondary: 'oklch(1 0 0)',
  secondaryContainer: 'oklch(0.918 0.039 289.09)',
  onSecondaryContainer: 'oklch(0.306 0.069 285.68)',

  // Tertiary - Pink
  tertiary: 'oklch(0.609 0.163 14.28)',
  onTertiary: 'oklch(1 0 0)',
  tertiaryContainer: 'oklch(0.957 0.056 16.41)',
  onTertiaryContainer: 'oklch(0.337 0.128 13.14)',

  // Error - Red
  error: 'oklch(0.576 0.214 27.35)',
  onError: 'oklch(1 0 0)',
  errorContainer: 'oklch(0.955 0.074 27.34)',
  onErrorContainer: 'oklch(0.33 0.17 24.84)',

  // Surface - Light
  surface: 'oklch(0.987 0.004 286.38)',
  onSurface: 'oklch(0.224 0.008 286.38)',
  surfaceVariant: 'oklch(0.921 0.011 286.52)',
  onSurfaceVariant: 'oklch(0.443 0.018 289.22)',
  surfaceContainerLowest: 'oklch(1 0 0)',
  surfaceContainerLow: 'oklch(0.976 0.003 288.17)',
  surfaceContainer: 'oklch(0.965 0.004 286.76)',
  surfaceContainerHigh: 'oklch(0.954 0.003 286.55)',
  surfaceContainerHighest: 'oklch(0.943 0.004 287.14)',

  // Background
  background: 'oklch(0.993 0.001 288.17)',
  onBackground: 'oklch(0.224 0.008 286.38)',

  // Outline
  outline: 'oklch(0.591 0.014 287.98)',
  outlineVariant: 'oklch(0.792 0.01 288.67)',

  // Other
  shadow: 'oklch(0 0 0)',
  scrim: 'oklch(0 0 0)',
  inverseSurface: 'oklch(0.277 0.01 286.96)',
  inverseOnSurface: 'oklch(0.926 0.004 286.76)',
  inversePrimary: 'oklch(0.858 0.094 290.01)'
}

/**
 * Dark theme color tokens (Material Design 3 default)
 */
export const darkColorTokens: ColorTokens = {
  // Primary
  primary: 'oklch(0.858 0.094 290.01)',
  onPrimary: 'oklch(0.345 0.162 286.18)',
  primaryContainer: 'oklch(0.419 0.169 286.57)',
  onPrimaryContainer: 'oklch(0.933 0.066 292.71)',

  // Secondary
  secondary: 'oklch(0.831 0.052 289.35)',
  onSecondary: 'oklch(0.372 0.082 287.46)',
  secondaryContainer: 'oklch(0.454 0.084 287.21)',
  onSecondaryContainer: 'oklch(0.918 0.039 289.09)',

  // Tertiary
  tertiary: 'oklch(0.891 0.084 15.26)',
  onTertiary: 'oklch(0.412 0.155 12.62)',
  tertiaryContainer: 'oklch(0.506 0.158 13.68)',
  onTertiaryContainer: 'oklch(0.957 0.056 16.41)',

  // Error
  error: 'oklch(0.879 0.114 26.76)',
  onError: 'oklch(0.408 0.204 25.72)',
  errorContainer: 'oklch(0.488 0.207 27.02)',
  onErrorContainer: 'oklch(0.955 0.074 27.34)',

  // Surface - Dark
  surface: 'oklch(0.171 0.008 286.96)',
  onSurface: 'oklch(0.901 0.004 287.14)',
  surfaceVariant: 'oklch(0.363 0.015 289.35)',
  onSurfaceVariant: 'oklch(0.792 0.01 288.67)',
  surfaceContainerLowest: 'oklch(0.13 0.009 283.58)',
  surfaceContainerLow: 'oklch(0.203 0.008 287.74)',
  surfaceContainer: 'oklch(0.224 0.009 286.96)',
  surfaceContainerHigh: 'oklch(0.245 0.009 287.34)',
  surfaceContainerHighest: 'oklch(0.277 0.01 286.96)',

  // Background
  background: 'oklch(0.149 0.009 286.96)',
  onBackground: 'oklch(0.901 0.004 287.14)',

  // Outline
  outline: 'oklch(0.545 0.013 287.98)',
  outlineVariant: 'oklch(0.363 0.015 289.35)',

  // Other
  shadow: 'oklch(0 0 0)',
  scrim: 'oklch(0 0 0)',
  inverseSurface: 'oklch(0.901 0.004 287.14)',
  inverseOnSurface: 'oklch(0.277 0.01 286.96)',
  inversePrimary: 'oklch(0.515 0.177 286.75)'
}

/**
 * Generate CSS custom properties for color tokens
 */
export function generateColorCSS(tokens: ColorTokens, isDark = false): string {
  const selector = isDark ? '[data-theme="dark"]' : ':root'

  return `${selector} {
  --md-sys-color-primary: ${tokens.primary};
  --md-sys-color-on-primary: ${tokens.onPrimary};
  --md-sys-color-primary-container: ${tokens.primaryContainer};
  --md-sys-color-on-primary-container: ${tokens.onPrimaryContainer};

  --md-sys-color-secondary: ${tokens.secondary};
  --md-sys-color-on-secondary: ${tokens.onSecondary};
  --md-sys-color-secondary-container: ${tokens.secondaryContainer};
  --md-sys-color-on-secondary-container: ${tokens.onSecondaryContainer};

  --md-sys-color-tertiary: ${tokens.tertiary};
  --md-sys-color-on-tertiary: ${tokens.onTertiary};
  --md-sys-color-tertiary-container: ${tokens.tertiaryContainer};
  --md-sys-color-on-tertiary-container: ${tokens.onTertiaryContainer};

  --md-sys-color-error: ${tokens.error};
  --md-sys-color-on-error: ${tokens.onError};
  --md-sys-color-error-container: ${tokens.errorContainer};
  --md-sys-color-on-error-container: ${tokens.onErrorContainer};

  --md-sys-color-surface: ${tokens.surface};
  --md-sys-color-on-surface: ${tokens.onSurface};
  --md-sys-color-surface-variant: ${tokens.surfaceVariant};
  --md-sys-color-on-surface-variant: ${tokens.onSurfaceVariant};
  --md-sys-color-surface-container-lowest: ${tokens.surfaceContainerLowest};
  --md-sys-color-surface-container-low: ${tokens.surfaceContainerLow};
  --md-sys-color-surface-container: ${tokens.surfaceContainer};
  --md-sys-color-surface-container-high: ${tokens.surfaceContainerHigh};
  --md-sys-color-surface-container-highest: ${tokens.surfaceContainerHighest};

  --md-sys-color-background: ${tokens.background};
  --md-sys-color-on-background: ${tokens.onBackground};

  --md-sys-color-outline: ${tokens.outline};
  --md-sys-color-outline-variant: ${tokens.outlineVariant};

  --md-sys-color-shadow: ${tokens.shadow};
  --md-sys-color-scrim: ${tokens.scrim};
  --md-sys-color-inverse-surface: ${tokens.inverseSurface};
  --md-sys-color-inverse-on-surface: ${tokens.inverseOnSurface};
  --md-sys-color-inverse-primary: ${tokens.inversePrimary};
}
`
}
