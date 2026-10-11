import { cva } from 'class-variance-authority'

export const cardVariants = cva(
  ['rounded-lg', 'p-4', 'transition-shadow duration-200'],
  {
    variants: {
      variant: {
        filled: [
          'bg-[oklch(var(--md-sys-color-secondary-container))]',
          'text-[oklch(var(--md-sys-color-on-secondary-container))]'
        ],
        outlined: [
          'bg-transparent',
          'text-[oklch(var(--md-sys-color-on-surface))]',
          'border-2',
          'border-[oklch(var(--md-sys-color-outline))]'
        ],
        elevated: [
          'bg-[oklch(var(--md-sys-color-surface))]',
          'text-[oklch(var(--md-sys-color-on-surface))]'
        ]
      },
      elevation: {
        0: '',
        1: '',
        2: '',
        3: '',
        4: '',
        5: ''
      }
    },
    defaultVariants: {
      variant: 'filled',
      elevation: 0
    }
  }
)
