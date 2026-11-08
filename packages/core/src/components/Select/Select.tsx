import { forwardRef, useId } from 'react'
import { cn } from '../../utils/cn'
import {
  selectContainerVariants,
  labelVariants,
  selectVariants,
  helperTextVariants
} from './Select.styles'
import type { SelectProps } from './Select.types'

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      variant = 'filled',
      size = 'medium',
      label,
      helperText,
      error = false,
      errorMessage,
      fullWidth = false,
      options,
      className,
      style,
      disabled,
      id,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const displayHelperText = error && errorMessage ? errorMessage : helperText
    const generatedId = useId()
    const controlId = id ?? generatedId
    const helperId = displayHelperText ? `${controlId}-helper` : undefined
    const describedBy = [ariaDescribedBy, helperId].filter(Boolean).join(' ') || undefined

    const getFontSize = () => {
      if (size === 'small') return 'calc(var(--md-sys-typescale-base-font-size) * 0.875)'
      if (size === 'large') return 'calc(var(--md-sys-typescale-base-font-size) * 1.125)'
      return 'var(--md-sys-typescale-base-font-size)'
    }

    return (
      <div className={cn(selectContainerVariants({ fullWidth }))}>
        {label && (
          <label
            htmlFor={controlId}
            className={cn(labelVariants({ error, size }))}
            style={{
              fontSize:
                size === 'small'
                  ? 'calc(var(--md-sys-typescale-base-font-size) * 0.875)'
                  : size === 'large'
                    ? 'calc(var(--md-sys-typescale-base-font-size) * 1.125)'
                    : 'var(--md-sys-typescale-base-font-size)',
              lineHeight: 'var(--md-sys-typescale-line-height)',
              fontFamily: 'var(--md-sys-typescale-font-family-base)'
            }}
          >
            {label}
          </label>
        )}

        <div className="relative">
          <select
            ref={ref}
            id={controlId}
            aria-invalid={error || undefined}
            aria-describedby={describedBy}
            disabled={disabled}
            className={cn(selectVariants({ variant, size, error }), className)}
            style={{
              borderRadius: 'var(--md-sys-shape-corner-medium)',
              fontSize: getFontSize(),
              lineHeight: 'var(--md-sys-typescale-line-height)',
              letterSpacing: 'var(--md-sys-typescale-letter-spacing)',
              fontFamily: 'var(--md-sys-typescale-font-family-base)',
              ...style
            }}
            {...props}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          <div
            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'oklch(var(--md-sys-color-on-surface-variant))' }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {displayHelperText && (
          <span
            id={helperId}
            className={cn(helperTextVariants({ error }))}
            style={{
              fontSize: 'calc(var(--md-sys-typescale-base-font-size) * 0.75)',
              lineHeight: 'var(--md-sys-typescale-line-height)',
              fontFamily: 'var(--md-sys-typescale-font-family-base)'
            }}
          >
            {displayHelperText}
          </span>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'
