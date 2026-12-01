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
      onKeyDown,
      ...props
    },
    ref
  ) => {
    // A chip with an onClick handler behaves like a (toggle) button.
    const interactive = Boolean(onClick)

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabled) return
      onClick?.(e)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e)
      if (e.defaultPrevented || disabled || !interactive || e.target !== e.currentTarget) return
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        e.currentTarget.click()
      }
    }

    const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()
      if (disabled) return
      onDelete?.()
    }

    return (
      <div
        ref={ref}
        role={interactive ? 'button' : undefined}
        tabIndex={interactive && !disabled ? 0 : undefined}
        aria-pressed={interactive ? selected : undefined}
        aria-disabled={disabled || undefined}
        className={cn(chipVariants({ variant, size, selected, disabled }), className)}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        style={{
          borderRadius: 'var(--md-sys-shape-corner-small)',
          fontFamily: 'var(--md-sys-typescale-font-family-base)',
          ...style
        }}
        {...props}
      >
        {icon && (
          <span className="flex items-center" aria-hidden="true">
            {icon}
          </span>
        )}
        <span>{label}</span>
        {onDelete && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={disabled}
            className="flex items-center justify-center w-4 h-4 p-0 border-0 bg-transparent text-current cursor-pointer rounded-full hover:opacity-70 transition-opacity"
            aria-label={`Remove ${label}`}
          >
            <span aria-hidden="true">✕</span>
          </button>
        )}
      </div>
    )
  }
)

Chip.displayName = 'Chip'
