import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}', '../../packages/core/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'oklch(var(--md-sys-color-primary) / <alpha-value>)',
        'on-primary': 'oklch(var(--md-sys-color-on-primary) / <alpha-value>)',
        'primary-container': 'oklch(var(--md-sys-color-primary-container) / <alpha-value>)',
        'on-primary-container': 'oklch(var(--md-sys-color-on-primary-container) / <alpha-value>)',
        secondary: 'oklch(var(--md-sys-color-secondary) / <alpha-value>)',
        'on-secondary': 'oklch(var(--md-sys-color-on-secondary) / <alpha-value>)',
        'secondary-container': 'oklch(var(--md-sys-color-secondary-container) / <alpha-value>)',
        'on-secondary-container':
          'oklch(var(--md-sys-color-on-secondary-container) / <alpha-value>)',
        tertiary: 'oklch(var(--md-sys-color-tertiary) / <alpha-value>)',
        'on-tertiary': 'oklch(var(--md-sys-color-on-tertiary) / <alpha-value>)',
        error: 'oklch(var(--md-sys-color-error) / <alpha-value>)',
        'on-error': 'oklch(var(--md-sys-color-on-error) / <alpha-value>)',
        surface: 'oklch(var(--md-sys-color-surface) / <alpha-value>)',
        'on-surface': 'oklch(var(--md-sys-color-on-surface) / <alpha-value>)',
        outline: 'oklch(var(--md-sys-color-outline) / <alpha-value>)'
      },
      fontSize: {
        xs: ['calc(var(--md-sys-typescale-base-font-size) * 0.75)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        sm: ['calc(var(--md-sys-typescale-base-font-size) * 0.875)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        base: ['var(--md-sys-typescale-base-font-size)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        lg: ['calc(var(--md-sys-typescale-base-font-size) * 1.125)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        xl: ['calc(var(--md-sys-typescale-base-font-size) * 1.25)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        '2xl': ['calc(var(--md-sys-typescale-base-font-size) * 1.5)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        '3xl': ['calc(var(--md-sys-typescale-base-font-size) * 1.875)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        '4xl': ['calc(var(--md-sys-typescale-base-font-size) * 2.25)', { lineHeight: 'var(--md-sys-typescale-line-height)' }],
        '5xl': ['calc(var(--md-sys-typescale-base-font-size) * 3)', { lineHeight: 'var(--md-sys-typescale-line-height)' }]
      }
    }
  }
} satisfies Config
