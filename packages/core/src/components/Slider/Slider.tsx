import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { sliderContainerVariants, sliderInputVariants, sliderLabelVariants } from './Slider.styles'
import type { SliderProps } from './Slider.types'

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  ({ label, size = 'medium', showValue = false, value, className, ...props }, ref) => {
    return (
      <div className={cn(sliderContainerVariants())}>
        {(label || showValue) && (
          <div className="flex items-center justify-between">
            {label && (
              <label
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

/*
Add the following CSS to your global CSS file for proper slider styling:

input[type='range']::-webkit-slider-track {
  width: 100%;
  height: 100%;
  background: oklch(var(--md-sys-color-surface-container-highest));
  border-radius: var(--md-sys-shape-corner-full);
}

input[type='range']::-webkit-slider-thumb {
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: oklch(var(--md-sys-color-primary));
  cursor: pointer;
  transition: all 0.2s ease;
}

input[type='range']::-webkit-slider-thumb:hover {
  transform: scale(1.1);
  box-shadow: 0 0 0 8px oklch(var(--md-sys-color-primary) / 0.12);
}

input[type='range']::-webkit-slider-thumb:active {
  transform: scale(1.2);
  box-shadow: 0 0 0 12px oklch(var(--md-sys-color-primary) / 0.16);
}

input[type='range']::-moz-range-track {
  width: 100%;
  height: 100%;
  background: oklch(var(--md-sys-color-surface-container-highest));
  border-radius: var(--md-sys-shape-corner-full);
}

input[type='range']::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 50%;
  background: oklch(var(--md-sys-color-primary));
  cursor: pointer;
  transition: all 0.2s ease;
}

input[type='range']::-moz-range-thumb:hover {
  transform: scale(1.1);
  box-shadow: 0 0 0 8px oklch(var(--md-sys-color-primary) / 0.12);
}

input[type='range']::-moz-range-thumb:active {
  transform: scale(1.2);
  box-shadow: 0 0 0 12px oklch(var(--md-sys-color-primary) / 0.16);
}

input[type='range']:disabled::-webkit-slider-thumb {
  background: oklch(var(--md-sys-color-on-surface) / 0.38);
  cursor: not-allowed;
}

input[type='range']:disabled::-webkit-slider-track {
  background: oklch(var(--md-sys-color-surface-container-highest) / 0.38);
  cursor: not-allowed;
}

input[type='range']:disabled::-moz-range-thumb {
  background: oklch(var(--md-sys-color-on-surface) / 0.38);
  cursor: not-allowed;
}

input[type='range']:disabled::-moz-range-track {
  background: oklch(var(--md-sys-color-surface-container-highest) / 0.38);
  cursor: not-allowed;
}
*/
