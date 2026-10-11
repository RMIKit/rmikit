import { cva } from 'class-variance-authority'

export const iconButtonStyles = cva(
  [
    'inline-flex items-center justify-center',
    'rounded-full',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-38 disabled:cursor-not-allowed',
    'cursor-pointer',
  ],
  {
    variants: {
      variant: {
        filled: [
          'bg-primary text-on-primary',
          'hover:bg-primary/90 hover:shadow-md',
          'active:bg-primary/80',
          'focus:ring-primary',
        ],
        outlined: [
          'border border-outline text-on-surface-variant',
          'hover:bg-on-surface/8',
          'active:bg-on-surface/12',
          'focus:ring-primary',
        ],
        text: [
          'text-on-surface-variant',
          'hover:bg-on-surface/8',
          'active:bg-on-surface/12',
          'focus:ring-primary',
        ],
      },
      size: {
        small: 'h-8 w-8',
        medium: 'h-10 w-10',
        large: 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'text',
      size: 'medium',
    },
  }
)

export const iconButtonIconStyles = cva('flex-shrink-0', {
  variants: {
    size: {
      small: 'h-4 w-4',
      medium: 'h-5 w-5',
      large: 'h-6 w-6',
    },
  },
  defaultVariants: {
    size: 'medium',
  },
})
