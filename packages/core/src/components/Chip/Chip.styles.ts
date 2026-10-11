import { cva } from 'class-variance-authority'

export const chipVariants = cva(
  [
    'inline-flex',
    'items-center',
    'gap-2',
    'font-medium',
    'transition-all duration-200',
    'cursor-pointer'
  ],
  {
    variants: {
      variant: {
        filled: [
          'bg-[oklch(var(--md-sys-color-secondary-container))]',
          'text-[oklch(var(--md-sys-color-on-secondary-container))]',
          'hover:opacity-90'
        ],
        outlined: [
          'bg-transparent',
          'text-[oklch(var(--md-sys-color-on-surface))]',
          'border-2',
          'border-[oklch(var(--md-sys-color-outline))]',
          'hover:bg-[oklch(var(--md-sys-color-surface-variant))]'
        ]
      },
      size: {
        small: 'px-3 py-1 text-xs',
        medium: 'px-4 py-2 text-sm',
        large: 'px-5 py-3 text-base'
      },
      selected: {
        true: '',
        false: ''
      },
      disabled: {
        true: 'opacity-60 cursor-not-allowed',
        false: ''
      }
    },
    compoundVariants: [
      {
        variant: 'filled',
        selected: true,
        className: 'bg-[oklch(var(--md-sys-color-primary))] text-[oklch(var(--md-sys-color-on-primary))]'
      },
      {
        variant: 'outlined',
        selected: true,
        className: 'bg-[oklch(var(--md-sys-color-primary))] border-[oklch(var(--md-sys-color-primary))] text-[oklch(var(--md-sys-color-on-primary))]'
      }
    ],
    defaultVariants: {
      variant: 'filled',
      size: 'medium',
      selected: false,
      disabled: false
    }
  }
)
