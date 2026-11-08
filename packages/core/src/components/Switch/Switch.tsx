import { forwardRef, useState } from 'react'
import { cn } from '../../utils/cn'
import {
  switchContainerVariants,
  switchTrackVariants,
  switchThumbVariants,
  switchLabelVariants
} from './Switch.styles'
import type { SwitchProps } from './Switch.types'

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, size = 'medium', className, checked, disabled, onChange, defaultChecked, ...props }, ref) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked || false)
    const isControlled = checked !== undefined
    const isChecked = isControlled ? checked : internalChecked

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalChecked(e.target.checked)
      }
      onChange?.(e)
    }

    return (
      <label className={cn(switchContainerVariants(), className)}>
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className="sr-only"
          checked={isChecked}
          disabled={disabled}
          onChange={handleChange}
          {...props}
        />
        <div className={cn(switchTrackVariants({ size, checked: isChecked, disabled }))}>
          <div className={cn(switchThumbVariants({ size, checked: isChecked }))} />
        </div>
        {label && (
          <span
            className={cn(switchLabelVariants({ size }))}
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-base)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            {label}
          </span>
        )}
      </label>
    )
  }
)

Switch.displayName = 'Switch'
