import { forwardRef } from 'react'
import { IconButtonProps } from './IconButton.types'
import { iconButtonStyles, iconButtonIconStyles } from './IconButton.styles'

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      variant = 'text',
      size = 'medium',
      icon,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={iconButtonStyles({
          variant,
          size,
          className,
        })}
        disabled={disabled}
        {...props}
      >
        <span className={iconButtonIconStyles({ size })}>{icon}</span>
      </button>
    )
  }
)

IconButton.displayName = 'IconButton'
