/**
 * Material Design 3 Typography Tokens
 */

export interface TypographyTokens {
  fontSize: string
  lineHeight: string
  fontWeight: string
  letterSpacing: string
  fontFamily: string
}

export interface TypographyScale {
  displayLarge: TypographyTokens
  displayMedium: TypographyTokens
  displaySmall: TypographyTokens
  headlineLarge: TypographyTokens
  headlineMedium: TypographyTokens
  headlineSmall: TypographyTokens
  titleLarge: TypographyTokens
  titleMedium: TypographyTokens
  titleSmall: TypographyTokens
  bodyLarge: TypographyTokens
  bodyMedium: TypographyTokens
  bodySmall: TypographyTokens
  labelLarge: TypographyTokens
  labelMedium: TypographyTokens
  labelSmall: TypographyTokens
}

/**
 * Default Material Design 3 typography scale
 */
export const typographyScale: TypographyScale = {
  displayLarge: {
    fontSize: '57px',
    lineHeight: '64px',
    fontWeight: '400',
    letterSpacing: '-0.25px',
    fontFamily: 'var(--md-sys-typescale-brand-font-family, "Roboto", system-ui, sans-serif)'
  },
  displayMedium: {
    fontSize: '45px',
    lineHeight: '52px',
    fontWeight: '400',
    letterSpacing: '0px',
    fontFamily: 'var(--md-sys-typescale-brand-font-family, "Roboto", system-ui, sans-serif)'
  },
  displaySmall: {
    fontSize: '36px',
    lineHeight: '44px',
    fontWeight: '400',
    letterSpacing: '0px',
    fontFamily: 'var(--md-sys-typescale-brand-font-family, "Roboto", system-ui, sans-serif)'
  },
  headlineLarge: {
    fontSize: '32px',
    lineHeight: '40px',
    fontWeight: '400',
    letterSpacing: '0px',
    fontFamily: 'var(--md-sys-typescale-brand-font-family, "Roboto", system-ui, sans-serif)'
  },
  headlineMedium: {
    fontSize: '28px',
    lineHeight: '36px',
    fontWeight: '400',
    letterSpacing: '0px',
    fontFamily: 'var(--md-sys-typescale-brand-font-family, "Roboto", system-ui, sans-serif)'
  },
  headlineSmall: {
    fontSize: '24px',
    lineHeight: '32px',
    fontWeight: '400',
    letterSpacing: '0px',
    fontFamily: 'var(--md-sys-typescale-brand-font-family, "Roboto", system-ui, sans-serif)'
  },
  titleLarge: {
    fontSize: '22px',
    lineHeight: '28px',
    fontWeight: '400',
    letterSpacing: '0px',
    fontFamily: 'var(--md-sys-typescale-brand-font-family, "Roboto", system-ui, sans-serif)'
  },
  titleMedium: {
    fontSize: '16px',
    lineHeight: '24px',
    fontWeight: '500',
    letterSpacing: '0.15px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  },
  titleSmall: {
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: '500',
    letterSpacing: '0.1px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  },
  bodyLarge: {
    fontSize: '16px',
    lineHeight: '24px',
    fontWeight: '400',
    letterSpacing: '0.5px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  },
  bodyMedium: {
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: '400',
    letterSpacing: '0.25px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  },
  bodySmall: {
    fontSize: '12px',
    lineHeight: '16px',
    fontWeight: '400',
    letterSpacing: '0.4px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  },
  labelLarge: {
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: '500',
    letterSpacing: '0.1px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  },
  labelMedium: {
    fontSize: '12px',
    lineHeight: '16px',
    fontWeight: '500',
    letterSpacing: '0.5px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  },
  labelSmall: {
    fontSize: '11px',
    lineHeight: '16px',
    fontWeight: '500',
    letterSpacing: '0.5px',
    fontFamily: 'var(--md-sys-typescale-plain-font-family, "Roboto", system-ui, sans-serif)'
  }
}

/**
 * Generate CSS custom properties for typography tokens
 */
export function generateTypographyCSS(scale: TypographyScale): string {
  const entries = Object.entries(scale)
  const cssVars: string[] = []

  entries.forEach(([name, tokens]) => {
    const varName = name.replace(/([A-Z])/g, '-$1').toLowerCase()
    cssVars.push(`  --md-sys-typescale-${varName}-font-size: ${tokens.fontSize};`)
    cssVars.push(`  --md-sys-typescale-${varName}-line-height: ${tokens.lineHeight};`)
    cssVars.push(`  --md-sys-typescale-${varName}-font-weight: ${tokens.fontWeight};`)
    cssVars.push(`  --md-sys-typescale-${varName}-letter-spacing: ${tokens.letterSpacing};`)
  })

  return `:root {
  /* Font families */
  --md-sys-typescale-brand-font-family: "Roboto", system-ui, sans-serif;
  --md-sys-typescale-plain-font-family: "Roboto", system-ui, sans-serif;

  /* Typography scale */
${cssVars.join('\n')}
}
`
}
