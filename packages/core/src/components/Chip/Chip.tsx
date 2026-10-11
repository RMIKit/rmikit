import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { chipVariants } from './Chip.styles'
import type { ChipProps } from './Chip.types'

export const Chip = forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      variant = 'filled',
      size = 'medium',
      label,
      icon,
      onDelete,
      selected = false,
      disabled = false,
      className,
      style,
      onClick,
      ...props
    },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabled) return
      onClick?.(e)
    }

    const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()
      if (disabled) return
      onDelete?.()
    }

    return (
      <div
        ref={ref}
        className={cn(chipVariants({ variant, size, selected, disabled }), className)}
        onClick={handleClick}
        style={{
          borderRadius: 'var(--md-sys-shape-corner-small)',
          fontFamily: 'var(--md-sys-typescale-font-family-base)',
          ...style
        }}
        {...props}
      >
        {icon && <span className="flex items-center">{icon}</span>}
        <span>{label}</span>
        {onDelete && (
          <button
            onClick={handleDelete}
            disabled={disabled}
            className="flex items-center justify-center w-4 h-4 rounded-full hover:opacity-70 transition-opacity"
            aria-label="Delete"
          >
            ✕
          </button>
        )}
      </div>
    )
  }
)

Chip.displayName = 'Chip'
