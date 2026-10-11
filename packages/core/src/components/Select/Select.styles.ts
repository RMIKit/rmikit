import { cva } from 'class-variance-authority'

export const selectContainerVariants = cva(['flex', 'flex-col'], {
  variants: {
    fullWidth: {
      true: 'w-full',
      false: 'w-auto'
    }
  },
  defaultVariants: {
    fullWidth: false
  }
})

export const labelVariants = cva(['block', 'mb-2', 'font-medium'], {
  variants: {
    error: {
      true: 'text-[oklch(var(--md-sys-color-error))]',
      false: 'text-[oklch(var(--md-sys-color-on-surface))]'
    },
    size: {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg'
    }
  },
  defaultVariants: {
    error: false,
    size: 'medium'
  }
})

export const selectVariants = cva(
  [
    'w-full',
    'px-4',
    'pr-10',
    'font-medium',
    'transition-all duration-200',
    'focus:outline-none',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    'cursor-pointer',
    'appearance-none'
  ],
  {
    variants: {
      variant: {
        filled: [
          'border-0',
          'border-b-2',
          'bg-[oklch(var(--md-sys-color-surface-variant))]',
          'text-[oklch(var(--md-sys-color-on-surface))]',
          'border-[oklch(var(--md-sys-color-on-surface-variant))]',
          'focus:border-[oklch(var(--md-sys-color-primary))]'
        ],
        outlined: [
          'border-2',
          'bg-transparent',
          'text-[oklch(var(--md-sys-color-on-surface))]',
          'border-[oklch(var(--md-sys-color-outline))]',
          'focus:border-2',
          'focus:border-[oklch(var(--md-sys-color-primary))]'
        ]
      },
      size: {
        small: 'py-2 text-sm',
        medium: 'py-3 text-base',
        large: 'py-4 text-lg'
      },
      error: {
        true: ''
      }
    },
    compoundVariants: [
      {
        variant: 'filled',
        error: true,
        className: 'border-[oklch(var(--md-sys-color-error))]'
      },
      {
        variant: 'outlined',
        error: true,
        className: 'border-[oklch(var(--md-sys-color-error))]'
      }
    ],
    defaultVariants: {
      variant: 'filled',
      size: 'medium',
      error: false
    }
  }
)

export const helperTextVariants = cva(['mt-1', 'text-xs'], {
  variants: {
    error: {
      true: 'text-[oklch(var(--md-sys-color-error))]',
      false: 'text-[oklch(var(--md-sys-color-on-surface-variant))]'
    }
  },
  defaultVariants: {
    error: false
  }
})
