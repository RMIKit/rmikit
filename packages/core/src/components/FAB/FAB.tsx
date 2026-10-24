import { forwardRef } from 'react'
import { FABProps } from './FAB.types'
import { fabStyles, fabIconStyles, fabLabelStyles } from './FAB.styles'

export const FAB = forwardRef<HTMLButtonElement, FABProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      icon,
      label,
      extended = false,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const isExtended = Boolean(extended && label)

    return (
      <button
        ref={ref}
        className={fabStyles({
          variant,
          size,
          extended: isExtended,
          className,
        })}
        disabled={disabled}
        {...props}
      >
        <span className={fabIconStyles({ size })}>{icon}</span>
        {isExtended && (
          <span className={fabLabelStyles({ size })}>{label}</span>
        )}
      </button>
    )
  }
)

FAB.displayName = 'FAB'
