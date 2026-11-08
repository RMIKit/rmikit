import { forwardRef, useId } from 'react'
import { cn } from '../../utils/cn'
import {
  textFieldContainerVariants,
  textFieldVariants,
  labelVariants,
  helperTextVariants
} from './TextField.styles'
import type { TextFieldProps } from './TextField.types'

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      variant = 'filled',
      size = 'medium',
      label,
      helperText,
      error = false,
      errorMessage,
      fullWidth = false,
      startIcon,
      endIcon,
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

    // Get font size based on size (use inline styles for real-time updates)
    const getFontSize = () => {
      if (size === 'small') return 'calc(var(--md-sys-typescale-base-font-size) * 0.875)'
      if (size === 'large') return 'calc(var(--md-sys-typescale-base-font-size) * 1.125)'
      return 'var(--md-sys-typescale-base-font-size)'
    }

    return (
      <div className={cn(textFieldContainerVariants({ fullWidth }))}>
        {label && (
          <label
            htmlFor={controlId}
            className={cn(labelVariants({ error, size }))}
            style={{
              fontSize:
                size === 'small'
                  ? 'calc(var(--md-sys-typescale-base-font-size) * 0.75)'
                  : size === 'large'
                    ? 'var(--md-sys-typescale-base-font-size)'
                    : 'calc(var(--md-sys-typescale-base-font-size) * 0.875)',
              lineHeight: 'var(--md-sys-typescale-line-height)',
              fontFamily: 'var(--md-sys-typescale-font-family-base)'
            }}
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {startIcon && (
            <div className="absolute left-3 pointer-events-none opacity-70">
              {startIcon}
            </div>
          )}

          <input
            ref={ref}
            id={controlId}
            aria-invalid={error || undefined}
            aria-describedby={describedBy}
            disabled={disabled}
            className={cn(
              textFieldVariants({ variant, size, error }),
              startIcon && 'pl-10',
              endIcon && 'pr-10',
              className
            )}
            style={{
              borderRadius: 'var(--md-sys-shape-corner-medium)',
              fontSize: getFontSize(),
              lineHeight: 'var(--md-sys-typescale-line-height)',
              letterSpacing: 'var(--md-sys-typescale-letter-spacing)',
              fontFamily: 'var(--md-sys-typescale-font-family-base)',
              ...style
            }}
            {...props}
          />

          {endIcon && (
            <div className="absolute right-3 pointer-events-none opacity-70">{endIcon}</div>
          )}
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

TextField.displayName = 'TextField'
