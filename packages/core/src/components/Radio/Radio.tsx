import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { radioContainerVariants, radioInputVariants, radioLabelVariants } from './Radio.styles'
import type { RadioProps } from './Radio.types'

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, size = 'medium', error = false, className, ...props }, ref) => {
    return (
      <label className={cn(radioContainerVariants())}>
        <input
          ref={ref}
          type="radio"
          className={cn(radioInputVariants({ size }), className)}
          {...props}
        />
        {label && (
          <span
            className={cn(radioLabelVariants({ size, error }))}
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

Radio.displayName = 'Radio'
