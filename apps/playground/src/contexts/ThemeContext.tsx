import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import {
  argbFromHex,
  themeFromSourceColor,
  hexFromArgb,
  type Theme
} from '@material/material-color-utilities'
import { oklch } from 'culori'

export interface DesignTokens {
  seedColors: {
    primary: string
    secondary?: string
    tertiary?: string
    neutral?: string
    error?: string
  }
  surfaceColors: {
    outline?: string // border color for outlined components
    surfaceVariant?: string // background for filled text fields
    onSurfaceVariant?: string // text on surface variant
  }
  borderRadius: {
    base: number // base value in px, small=2x, medium=3x, large=4x
    full: string // for fully rounded (e.g., 9999px)
  }
  spacing: {
    horizontal: number // horizontal spacing unit in px
    vertical: number // vertical spacing unit in px
  }
  elevation: {
    base: number // base elevation level, others scale from this
  }
  typography: {
    baseFontFamily: string // base/body font family
    accentFontFamily?: string // optional accent/display font family for headings
    baseFontSize: number // base font size in px (rem calculation base)
    fontWeight: {
      regular: number
      medium: number
      bold: number
    }
    lineHeight: number // multiplier for line height (e.g., 1.5 = 150%)
    letterSpacing: number // in px
  }
}

const defaultTokens: DesignTokens = {
  seedColors: {
    primary: '#6750A4', // Material Purple
    secondary: '#625B71', // Material Neutral Variant (muted purple-grey)
    tertiary: '#7D5260' // Material Tertiary (rosy mauve)
  },
  surfaceColors: {
    // Optional overrides - if not set, will use MD3 generated colors
  },
  borderRadius: {
    base: 4, // 4px base, small=2x, medium=3x, large=4x
    full: '50%' // for fully rounded elements (circles, pills)
  },
  spacing: {
    horizontal: 12, // horizontal padding unit
    vertical: 5 // vertical padding unit
  },
  elevation: {
    base: 1 // base level, generates level1-5 by scaling
  },
  typography: {
    baseFontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    baseFontSize: 16, // 16px = 1rem
    fontWeight: {
      regular: 400,
      medium: 500,
      bold: 700
    },
    lineHeight: 1.5, // 150%
    letterSpacing: 0 // 0px
  }
}

interface ThemeContextType {
  tokens: DesignTokens
  materialTheme: Theme | null
  isDarkMode: boolean
  setDarkMode: (dark: boolean) => void
  updateSeedColor: (colorKey: keyof DesignTokens['seedColors'], color: string | undefined) => void
  updateSurfaceColor: (colorKey: keyof DesignTokens['surfaceColors'], color: string | undefined) => void
  updateBorderRadiusBase: (base: number) => void
  updateSpacingHorizontal: (horizontal: number) => void
  updateSpacingVertical: (vertical: number) => void
  updateElevationBase: (base: number) => void
  updateTypographyBaseFontFamily: (baseFontFamily: string) => void
  updateTypographyAccentFontFamily: (accentFontFamily: string | undefined) => void
  updateTypographyBaseFontSize: (baseFontSize: number) => void
  updateTypographyFontWeight: (weightKey: keyof DesignTokens['typography']['fontWeight'], weight: number) => void
  updateTypographyLineHeight: (lineHeight: number) => void
  updateTypographyLetterSpacing: (letterSpacing: number) => void
  resetTokens: () => void
  downloadConfig: () => void
  downloadCSS: () => void
  loadConfig: (config: DesignTokens) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<DesignTokens>(defaultTokens)

  const [materialTheme, setMaterialTheme] = useState<Theme | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )

  useEffect(() => {
    // Generate Material Design 3 theme from primary seed color
    const primaryArgb = argbFromHex(tokens.seedColors.primary)
    const theme = themeFromSourceColor(primaryArgb)
    setMaterialTheme(theme)

    // Get the appropriate color scheme
    const scheme = isDarkMode ? theme.schemes.dark : theme.schemes.light

    // Generate secondary and tertiary themes if custom colors are provided
    const secondaryScheme = tokens.seedColors.secondary
      ? (isDarkMode
          ? themeFromSourceColor(argbFromHex(tokens.seedColors.secondary)).schemes.dark
          : themeFromSourceColor(argbFromHex(tokens.seedColors.secondary)).schemes.light)
      : scheme

    const tertiaryScheme = tokens.seedColors.tertiary
      ? (isDarkMode
          ? themeFromSourceColor(argbFromHex(tokens.seedColors.tertiary)).schemes.dark
          : themeFromSourceColor(argbFromHex(tokens.seedColors.tertiary)).schemes.light)
      : scheme

    // Manually apply theme colors as OKLCH values to match our button styles
    const root = document.documentElement

    // Convert ARGB to OKLCH format that our buttons expect (L C H without oklch wrapper)
    const argbToOklchVars = (argbColor: number): string => {
      const hexColor = hexFromArgb(argbColor)
      const oklchColor = oklch(hexColor)
      if (!oklchColor) return '0 0 0'
      return `${oklchColor.l.toFixed(3)} ${(oklchColor.c || 0).toFixed(3)} ${(oklchColor.h || 0).toFixed(2)}`
    }

    // Apply Material Design 3 color tokens
    root.style.setProperty('--md-sys-color-primary', argbToOklchVars(scheme.primary))
    root.style.setProperty('--md-sys-color-on-primary', argbToOklchVars(scheme.onPrimary))
    root.style.setProperty('--md-sys-color-primary-container', argbToOklchVars(scheme.primaryContainer))
    root.style.setProperty('--md-sys-color-on-primary-container', argbToOklchVars(scheme.onPrimaryContainer))

    // Apply secondary colors from secondary scheme or primary scheme
    root.style.setProperty('--md-sys-color-secondary', argbToOklchVars(secondaryScheme.primary))
    root.style.setProperty('--md-sys-color-on-secondary', argbToOklchVars(secondaryScheme.onPrimary))
    root.style.setProperty('--md-sys-color-secondary-container', argbToOklchVars(secondaryScheme.primaryContainer))
    root.style.setProperty('--md-sys-color-on-secondary-container', argbToOklchVars(secondaryScheme.onPrimaryContainer))

    // Apply tertiary colors from tertiary scheme or primary scheme
    root.style.setProperty('--md-sys-color-tertiary', argbToOklchVars(tertiaryScheme.primary))
    root.style.setProperty('--md-sys-color-on-tertiary', argbToOklchVars(tertiaryScheme.onPrimary))
    root.style.setProperty('--md-sys-color-tertiary-container', argbToOklchVars(tertiaryScheme.primaryContainer))
    root.style.setProperty('--md-sys-color-on-tertiary-container', argbToOklchVars(tertiaryScheme.onPrimaryContainer))

    root.style.setProperty('--md-sys-color-error', argbToOklchVars(scheme.error))
    root.style.setProperty('--md-sys-color-on-error', argbToOklchVars(scheme.onError))
    root.style.setProperty('--md-sys-color-error-container', argbToOklchVars(scheme.errorContainer))
    root.style.setProperty('--md-sys-color-on-error-container', argbToOklchVars(scheme.onErrorContainer))

    root.style.setProperty('--md-sys-color-surface', argbToOklchVars(scheme.surface))
    root.style.setProperty('--md-sys-color-on-surface', argbToOklchVars(scheme.onSurface))
    root.style.setProperty('--md-sys-color-surface-container-low', argbToOklchVars(theme.palettes.neutral.tone(isDarkMode ? 10 : 96)))
    root.style.setProperty('--md-sys-color-surface-container', argbToOklchVars(theme.palettes.neutral.tone(isDarkMode ? 12 : 94)))
    root.style.setProperty('--md-sys-color-surface-container-high', argbToOklchVars(theme.palettes.neutral.tone(isDarkMode ? 17 : 92)))
    root.style.setProperty('--md-sys-color-surface-container-highest', argbToOklchVars(theme.palettes.neutral.tone(isDarkMode ? 22 : 90)))

    // Set on-surface-container to match on-surface for proper contrast
    root.style.setProperty('--md-sys-color-on-surface-container', argbToOklchVars(scheme.onSurface))

    // Surface colors with custom overrides
    if (tokens.surfaceColors.outline) {
      const outlineOklch = oklch(tokens.surfaceColors.outline)
      if (outlineOklch) {
        root.style.setProperty('--md-sys-color-outline', `${outlineOklch.l.toFixed(3)} ${(outlineOklch.c || 0).toFixed(3)} ${(outlineOklch.h || 0).toFixed(2)}`)
      }
    } else {
      root.style.setProperty('--md-sys-color-outline', argbToOklchVars(scheme.outline))
    }

    if (tokens.surfaceColors.surfaceVariant) {
      const surfaceVariantOklch = oklch(tokens.surfaceColors.surfaceVariant)
      if (surfaceVariantOklch) {
        root.style.setProperty('--md-sys-color-surface-variant', `${surfaceVariantOklch.l.toFixed(3)} ${(surfaceVariantOklch.c || 0).toFixed(3)} ${(surfaceVariantOklch.h || 0).toFixed(2)}`)
      }
    } else {
      root.style.setProperty('--md-sys-color-surface-variant', argbToOklchVars(scheme.surfaceVariant))
    }

    if (tokens.surfaceColors.onSurfaceVariant) {
      const onSurfaceVariantOklch = oklch(tokens.surfaceColors.onSurfaceVariant)
      if (onSurfaceVariantOklch) {
        root.style.setProperty('--md-sys-color-on-surface-variant', `${onSurfaceVariantOklch.l.toFixed(3)} ${(onSurfaceVariantOklch.c || 0).toFixed(3)} ${(onSurfaceVariantOklch.h || 0).toFixed(2)}`)
      }
    } else {
      root.style.setProperty('--md-sys-color-on-surface-variant', argbToOklchVars(scheme.onSurfaceVariant))
    }

    root.style.setProperty('--md-sys-color-outline-variant', argbToOklchVars(scheme.outlineVariant))

    root.style.setProperty('--md-sys-color-background', argbToOklchVars(scheme.background))
    root.style.setProperty('--md-sys-color-on-background', argbToOklchVars(scheme.onBackground))

    // Apply border radius tokens (calculated from base)
    const baseRadius = tokens.borderRadius.base
    root.style.setProperty('--md-sys-shape-corner-small', `${baseRadius * 2}px`)
    root.style.setProperty('--md-sys-shape-corner-medium', `${baseRadius * 3}px`)
    root.style.setProperty('--md-sys-shape-corner-large', `${baseRadius * 4}px`)
    root.style.setProperty('--md-sys-shape-corner-full', tokens.borderRadius.full)

    // Apply spacing units
    root.style.setProperty('--md-sys-spacing-horizontal', `${tokens.spacing.horizontal}px`)
    root.style.setProperty('--md-sys-spacing-vertical', `${tokens.spacing.vertical}px`)

    // Apply elevation tokens (calculated from base)
    const baseElevation = tokens.elevation.base
    const generateElevation = (level: number) => {
      const blur = baseElevation * level
      const spread = Math.max(0, baseElevation * level - baseElevation)
      const opacity = 0.05 + (level - 1) * 0.025
      return `0 ${level}px ${blur}px ${spread}px rgb(0 0 0 / ${opacity})`
    }

    root.style.setProperty('--md-sys-elevation-level1', generateElevation(1))
    root.style.setProperty('--md-sys-elevation-level2', generateElevation(2))
    root.style.setProperty('--md-sys-elevation-level3', generateElevation(3))
    root.style.setProperty('--md-sys-elevation-level4', generateElevation(4))
    root.style.setProperty('--md-sys-elevation-level5', generateElevation(5))

    // Apply typography tokens
    root.style.setProperty('--md-sys-typescale-font-family-base', tokens.typography.baseFontFamily)
    root.style.setProperty('--md-sys-typescale-font-family-accent', tokens.typography.accentFontFamily || tokens.typography.baseFontFamily)
    root.style.setProperty('--md-sys-typescale-base-font-size', `${tokens.typography.baseFontSize}px`)
    root.style.setProperty('--md-sys-typescale-font-weight-regular', tokens.typography.fontWeight.regular.toString())
    root.style.setProperty('--md-sys-typescale-font-weight-medium', tokens.typography.fontWeight.medium.toString())
    root.style.setProperty('--md-sys-typescale-font-weight-bold', tokens.typography.fontWeight.bold.toString())
    root.style.setProperty('--md-sys-typescale-line-height', tokens.typography.lineHeight.toString())
    root.style.setProperty('--md-sys-typescale-letter-spacing', `${tokens.typography.letterSpacing}px`)

    // Apply to body element (use base font family)
    document.body.style.fontFamily = tokens.typography.baseFontFamily
    document.body.style.fontSize = `${tokens.typography.baseFontSize}px`
    document.body.style.lineHeight = tokens.typography.lineHeight.toString()
    document.body.style.letterSpacing = `${tokens.typography.letterSpacing}px`

    // Set data attribute for dark mode to control native form elements
    root.setAttribute('data-theme', isDarkMode ? 'dark' : 'light')
  }, [tokens, isDarkMode])

  const updateSeedColor = (
    colorKey: keyof DesignTokens['seedColors'],
    color: string | undefined
  ) => {
    setTokens((prev) => ({
      ...prev,
      seedColors: { ...prev.seedColors, [colorKey]: color }
    }))
  }

  const updateSurfaceColor = (
    colorKey: keyof DesignTokens['surfaceColors'],
    color: string | undefined
  ) => {
    setTokens((prev) => ({
      ...prev,
      surfaceColors: { ...prev.surfaceColors, [colorKey]: color }
    }))
  }

  const updateBorderRadiusBase = (base: number) => {
    setTokens((prev) => ({
      ...prev,
      borderRadius: { ...prev.borderRadius, base }
    }))
  }

  const updateSpacingHorizontal = (horizontal: number) => {
    setTokens((prev) => ({
      ...prev,
      spacing: { ...prev.spacing, horizontal }
    }))
  }

  const updateSpacingVertical = (vertical: number) => {
    setTokens((prev) => ({
      ...prev,
      spacing: { ...prev.spacing, vertical }
    }))
  }

  const updateElevationBase = (base: number) => {
    setTokens((prev) => ({
      ...prev,
      elevation: { base }
    }))
  }

  const updateTypographyBaseFontFamily = (baseFontFamily: string) => {
    setTokens((prev) => ({
      ...prev,
      typography: { ...prev.typography, baseFontFamily }
    }))
  }

  const updateTypographyAccentFontFamily = (accentFontFamily: string | undefined) => {
    setTokens((prev) => ({
      ...prev,
      typography: { ...prev.typography, accentFontFamily }
    }))
  }

  const updateTypographyBaseFontSize = (baseFontSize: number) => {
    setTokens((prev) => ({
      ...prev,
      typography: { ...prev.typography, baseFontSize }
    }))
  }

  const updateTypographyFontWeight = (
    weightKey: keyof DesignTokens['typography']['fontWeight'],
    weight: number
  ) => {
    setTokens((prev) => ({
      ...prev,
      typography: {
        ...prev.typography,
        fontWeight: { ...prev.typography.fontWeight, [weightKey]: weight }
      }
    }))
  }

  const updateTypographyLineHeight = (lineHeight: number) => {
    setTokens((prev) => ({
      ...prev,
      typography: { ...prev.typography, lineHeight }
    }))
  }

  const updateTypographyLetterSpacing = (letterSpacing: number) => {
    setTokens((prev) => ({
      ...prev,
      typography: { ...prev.typography, letterSpacing }
    }))
  }

  const resetTokens = () => {
    setTokens(defaultTokens)
  }

  const setDarkMode = (dark: boolean) => {
    setIsDarkMode(dark)
  }

  const downloadConfig = () => {
    const dataStr = JSON.stringify(tokens, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'material-design-tokens.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const downloadCSS = () => {
    if (!materialTheme) return

    const scheme = isDarkMode ? materialTheme.schemes.dark : materialTheme.schemes.light

    // Calculate border radius values
    const baseRadius = tokens.borderRadius.base
    const borderRadiusSmall = `${baseRadius * 2}px`
    const borderRadiusMedium = `${baseRadius * 3}px`
    const borderRadiusLarge = `${baseRadius * 4}px`

    // Calculate elevation values
    const baseElevation = tokens.elevation.base
    const generateElevation = (level: number) => {
      const blur = baseElevation * level
      const spread = Math.max(0, baseElevation * level - baseElevation)
      const opacity = 0.05 + (level - 1) * 0.025
      return `0 ${level}px ${blur}px ${spread}px rgb(0 0 0 / ${opacity})`
    }

    const cssVars = `/* Material Design 3 Theme - Generated */
:root {
  /* Primary */
  --md-sys-color-primary: ${hexFromArgb(scheme.primary)};
  --md-sys-color-on-primary: ${hexFromArgb(scheme.onPrimary)};
  --md-sys-color-primary-container: ${hexFromArgb(scheme.primaryContainer)};
  --md-sys-color-on-primary-container: ${hexFromArgb(scheme.onPrimaryContainer)};

  /* Secondary */
  --md-sys-color-secondary: ${hexFromArgb(scheme.secondary)};
  --md-sys-color-on-secondary: ${hexFromArgb(scheme.onSecondary)};
  --md-sys-color-secondary-container: ${hexFromArgb(scheme.secondaryContainer)};
  --md-sys-color-on-secondary-container: ${hexFromArgb(scheme.onSecondaryContainer)};

  /* Tertiary */
  --md-sys-color-tertiary: ${hexFromArgb(scheme.tertiary)};
  --md-sys-color-on-tertiary: ${hexFromArgb(scheme.onTertiary)};
  --md-sys-color-tertiary-container: ${hexFromArgb(scheme.tertiaryContainer)};
  --md-sys-color-on-tertiary-container: ${hexFromArgb(scheme.onTertiaryContainer)};

  /* Error */
  --md-sys-color-error: ${hexFromArgb(scheme.error)};
  --md-sys-color-on-error: ${hexFromArgb(scheme.onError)};
  --md-sys-color-error-container: ${hexFromArgb(scheme.errorContainer)};
  --md-sys-color-on-error-container: ${hexFromArgb(scheme.onErrorContainer)};

  /* Surface */
  --md-sys-color-surface: ${hexFromArgb(scheme.surface)};
  --md-sys-color-on-surface: ${hexFromArgb(scheme.onSurface)};
  --md-sys-color-surface-variant: ${hexFromArgb(scheme.surfaceVariant)};
  --md-sys-color-on-surface-variant: ${hexFromArgb(scheme.onSurfaceVariant)};

  /* Outline */
  --md-sys-color-outline: ${hexFromArgb(scheme.outline)};
  --md-sys-color-outline-variant: ${hexFromArgb(scheme.outlineVariant)};

  /* Background */
  --md-sys-color-background: ${hexFromArgb(scheme.background)};
  --md-sys-color-on-background: ${hexFromArgb(scheme.onBackground)};

  /* Shape */
  --md-sys-shape-corner-small: ${borderRadiusSmall};
  --md-sys-shape-corner-medium: ${borderRadiusMedium};
  --md-sys-shape-corner-large: ${borderRadiusLarge};
  --md-sys-shape-corner-full: ${tokens.borderRadius.full};

  /* Spacing */
  --md-sys-spacing-horizontal: ${tokens.spacing.horizontal}px;
  --md-sys-spacing-vertical: ${tokens.spacing.vertical}px;

  /* Elevation */
  --md-sys-elevation-level1: ${generateElevation(1)};
  --md-sys-elevation-level2: ${generateElevation(2)};
  --md-sys-elevation-level3: ${generateElevation(3)};
  --md-sys-elevation-level4: ${generateElevation(4)};
  --md-sys-elevation-level5: ${generateElevation(5)};

  /* Typography */
  --md-sys-typescale-font-family-base: ${tokens.typography.baseFontFamily};
  --md-sys-typescale-font-family-accent: ${tokens.typography.accentFontFamily || tokens.typography.baseFontFamily};
  --md-sys-typescale-base-font-size: ${tokens.typography.baseFontSize}px;
  --md-sys-typescale-font-weight-regular: ${tokens.typography.fontWeight.regular};
  --md-sys-typescale-font-weight-medium: ${tokens.typography.fontWeight.medium};
  --md-sys-typescale-font-weight-bold: ${tokens.typography.fontWeight.bold};
  --md-sys-typescale-line-height: ${tokens.typography.lineHeight};
  --md-sys-typescale-letter-spacing: ${tokens.typography.letterSpacing}px;
}
`

    const dataBlob = new Blob([cssVars], { type: 'text/css' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'material-theme.css'
    link.click()
    URL.revokeObjectURL(url)
  }

  const loadConfig = (config: DesignTokens) => {
    setTokens(config)
  }

  return (
    <ThemeContext.Provider
      value={{
        tokens,
        materialTheme,
        isDarkMode,
        setDarkMode,
        updateSeedColor,
        updateSurfaceColor,
        updateBorderRadiusBase,
        updateSpacingHorizontal,
        updateSpacingVertical,
        updateElevationBase,
        updateTypographyBaseFontFamily,
        updateTypographyAccentFontFamily,
        updateTypographyBaseFontSize,
        updateTypographyFontWeight,
        updateTypographyLineHeight,
        updateTypographyLetterSpacing,
        resetTokens,
        downloadConfig,
        downloadCSS,
        loadConfig
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
