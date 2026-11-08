import { forwardRef, useId } from 'react'
import { cn } from '../../utils/cn'
import { sliderContainerVariants, sliderInputVariants, sliderLabelVariants } from './Slider.styles'
import type { SliderProps } from './Slider.types'

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  ({ label, size = 'medium', showValue = false, value, className, id, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    return (
      <div className={cn(sliderContainerVariants())}>
        {(label || showValue) && (
          <div className="flex items-center justify-between">
            {label && (
              <label
                htmlFor={inputId}
                className={cn(sliderLabelVariants({ size }))}
                style={{
                  fontFamily: 'var(--md-sys-typescale-font-family-base)',
                  color: 'oklch(var(--md-sys-color-on-surface))'
                }}
              >
                {label}
              </label>
            )}
            {showValue && (
              <span
                className="text-sm font-medium"
                style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
              >
                {value}
              </span>
            )}
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          type="range"
          value={value}
          className={cn(sliderInputVariants({ size }), className)}
          {...props}
        />
      </div>
    )
  }
)

Slider.displayName = 'Slider'
