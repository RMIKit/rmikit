import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { buttonVariants } from './Button.styles'
import type { ButtonProps } from './Button.types'

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'filled',
      size,
      fullWidth,
      loading,
      disabled,
      startIcon,
      endIcon,
      children,
      className,
      style,
      ...props
    },
    ref
  ) => {
    // Determine box shadow based on variant
    const getBoxShadow = () => {
      if (variant === 'filled') {
        return 'var(--md-sys-elevation-level2)'
      }
      if (variant === 'elevated') {
        return 'var(--md-sys-elevation-level3)'
      }
      return 'none'
    }

    // Determine padding based on size (using spacing multipliers)
    const getPaddingVertical = () => {
      if (size === 'small') return 'calc(var(--md-sys-spacing-vertical) * 0.8)'
      if (size === 'large') return 'calc(var(--md-sys-spacing-vertical) * 1.2)'
      return 'var(--md-sys-spacing-vertical)'
    }

    const getPaddingHorizontal = () => {
      if (size === 'small') return 'calc(var(--md-sys-spacing-horizontal) * 0.75)'
      if (size === 'large') return 'calc(var(--md-sys-spacing-horizontal) * 1.5)'
      return 'var(--md-sys-spacing-horizontal)'
    }

    // Get font size based on size (use inline styles for real-time updates)
    const getFontSize = () => {
      if (size === 'small') return 'calc(var(--md-sys-typescale-base-font-size) * 0.875)'
      if (size === 'large') return 'calc(var(--md-sys-typescale-base-font-size) * 1.125)'
      return 'var(--md-sys-typescale-base-font-size)'
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        style={{
          borderRadius: 'var(--md-sys-shape-corner-large)',
          boxShadow: getBoxShadow(),
          paddingTop: getPaddingVertical(),
          paddingBottom: getPaddingVertical(),
          paddingLeft: getPaddingHorizontal(),
          paddingRight: getPaddingHorizontal(),
          fontSize: getFontSize(),
          lineHeight: 'var(--md-sys-typescale-line-height)',
          letterSpacing: 'var(--md-sys-typescale-letter-spacing)',
          fontFamily: 'var(--md-sys-typescale-font-family-base)',
          // @ts-expect-error - CSS custom properties for pseudo-elements
          '--button-radius': 'var(--md-sys-shape-corner-large)',
          ...style
        }}
        {...props}
      >
        {loading && (
          <span
            className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            aria-hidden="true"
          />
        )}
        {!loading && startIcon && <span className="mr-2">{startIcon}</span>}
        {children}
        {endIcon && <span className="ml-2">{endIcon}</span>}
      </button>
    )
  }
)

Button.displayName = 'Button'
