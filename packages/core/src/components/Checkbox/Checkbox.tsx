import { forwardRef, useCallback, useEffect, useRef } from 'react'
import { cn } from '../../utils/cn'
import { checkboxContainerVariants, checkboxInputVariants, checkboxLabelVariants } from './Checkbox.styles'
import type { CheckboxProps } from './Checkbox.types'

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, size = 'medium', error = false, indeterminate = false, className, ...props }, ref) => {
    const inputRef = useRef<HTMLInputElement | null>(null)

    // Keep our own handle on the input while still honouring object and callback refs.
    const setRefs = useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate
      }
    }, [indeterminate])

    return (
      <label className={cn(checkboxContainerVariants())}>
        <input
          ref={setRefs}
          type="checkbox"
          aria-invalid={error || undefined}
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
