import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center',
    'font-medium',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    'relative overflow-hidden cursor-pointer',
    'before:absolute before:inset-0 before:[border-radius:var(--button-radius)]',
    'before:bg-current before:opacity-0',
    'before:transition-opacity before:duration-200',
    'hover:before:opacity-10',
    'active:before:opacity-15',
    'disabled:cursor-not-allowed'
  ],
  {
    variants: {
      variant: {
        filled:
          'bg-[oklch(var(--md-sys-color-primary))] border-0 text-[oklch(var(--md-sys-color-on-primary))]',
        'filled-secondary':
          'border-0 bg-[oklch(var(--md-sys-color-secondary))] text-[oklch(var(--md-sys-color-on-secondary))]',
        'filled-tertiary':
          'border-0 bg-[oklch(var(--md-sys-color-tertiary))] text-[oklch(var(--md-sys-color-on-tertiary))]',
        outlined:
          'bg-transparent border-2 border-solid border-[oklch(var(--md-sys-color-outline))] text-[oklch(var(--md-sys-color-primary))]',
        'outlined-secondary':
          'bg-transparent border-2 border-solid border-[oklch(var(--md-sys-color-outline))] text-[oklch(var(--md-sys-color-secondary))]',
        'outlined-tertiary':
          'bg-transparent border-2 border-solid border-[oklch(var(--md-sys-color-outline))] text-[oklch(var(--md-sys-color-tertiary))]',
        text: 'bg-transparent border-0 text-[oklch(var(--md-sys-color-primary))]',
        'text-secondary': 'bg-transparent border-0 text-[oklch(var(--md-sys-color-secondary))]',
        'text-tertiary': 'bg-transparent border-0 text-[oklch(var(--md-sys-color-tertiary))]',
        elevated:
          'border-0 bg-[oklch(var(--md-sys-color-primary-container))] text-[oklch(var(--md-sys-color-primary))]',
        tonal:
          'border-0 bg-[oklch(var(--md-sys-color-secondary-container))] text-[oklch(var(--md-sys-color-on-secondary-container))]',
        'tonal-tertiary':
          'border-0 bg-[oklch(var(--md-sys-color-tertiary-container))] text-[oklch(var(--md-sys-color-on-tertiary-container))]'
      },
      size: {
        small: 'text-sm',
        medium: 'text-base',
        large: 'text-lg'
      },
      fullWidth: {
        true: 'w-full'
      }
    },
    defaultVariants: {
      variant: 'filled',
      size: 'medium'
    }
  }
)
