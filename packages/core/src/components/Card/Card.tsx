import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { cardVariants } from './Card.styles'
import type { CardProps } from './Card.types'

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'filled', elevation = 0, className, style, children, ...props }, ref) => {
    const getElevationStyle = () => {
      if (variant === 'outlined' || elevation === 0) return {}

      // Use CSS variable for elevation
      return {
        boxShadow: `var(--md-sys-elevation-level${elevation})`
      }
    }

    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, elevation }), className)}
        style={{
          borderRadius: 'var(--md-sys-shape-corner-medium)',
          ...getElevationStyle(),
          ...style
        }}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
