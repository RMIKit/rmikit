import { cva } from 'class-variance-authority'

export const checkboxContainerVariants = cva(['inline-flex', 'items-center', 'gap-2'])

export const checkboxInputVariants = cva(
  [
    'cursor-pointer',
    'transition-all duration-200',
    'rounded-sm',
    'accent-[oklch(var(--md-sys-color-primary))]'
  ],
  {
    variants: {
      size: {
        small: 'w-4 h-4',
        medium: 'w-5 h-5',
        large: 'w-6 h-6'
      }
    },
    defaultVariants: {
      size: 'medium'
    }
  }
)

export const checkboxLabelVariants = cva(['cursor-pointer'], {
  variants: {
    size: {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg'
    },
    error: {
      true: 'text-[oklch(var(--md-sys-color-error))]',
      false: 'text-[oklch(var(--md-sys-color-on-surface))]'
    }
  },
  defaultVariants: {
    size: 'medium',
    error: false
  }
})
