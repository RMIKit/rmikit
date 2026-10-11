import { forwardRef, useEffect, useRef } from 'react'
import { cn } from '../../utils/cn'
import { checkboxContainerVariants, checkboxInputVariants, checkboxLabelVariants } from './Checkbox.styles'
import type { CheckboxProps } from './Checkbox.types'

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, size = 'medium', error = false, indeterminate = false, className, ...props }, ref) => {
    const internalRef = useRef<HTMLInputElement>(null)
    const checkboxRef = (ref as React.RefObject<HTMLInputElement>) || internalRef

    useEffect(() => {
      if (checkboxRef.current) {
        checkboxRef.current.indeterminate = indeterminate
      }
    }, [indeterminate, checkboxRef])

    return (
      <label className={cn(checkboxContainerVariants())}>
        <input
          ref={checkboxRef}
          type="checkbox"
          className={cn(checkboxInputVariants({ size }), className)}
          {...props}
        />
        {label && (
          <span
            className={cn(checkboxLabelVariants({ size, error }))}
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-base)'
            }}
          >
            {label}
          </span>
        )}
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'
