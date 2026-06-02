/**
 * @react-material/design-tokens
 * Material Design 3 design system tokens
 */

export * from './colors'
export * from './typography'
export * from './elevation'
export * from './motion'
export * from './shape'
export * from './state'

import { lightColorTokens, darkColorTokens, generateColorCSS } from './colors'
import { typographyScale, generateTypographyCSS } from './typography'
import { generateElevationCSS } from './elevation'
import { generateMotionCSS } from './motion'
import { generateShapeCSS } from './shape'
import { generateStateCSS } from './state'

/**
 * Generate complete CSS for all Material Design 3 tokens
 */
export function generateAllTokensCSS(): string {
  return [
    generateColorCSS(lightColorTokens),
    generateColorCSS(darkColorTokens, true),
    generateTypographyCSS(typographyScale),
    generateElevationCSS(),
    generateMotionCSS(),
    generateShapeCSS(),
    generateStateCSS()
  ].join('\n')
}
