import { cva } from 'class-variance-authority'

export const fabStyles = cva(
  [
    'inline-flex items-center justify-center',
    'rounded-full',
    'font-medium',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-38 disabled:cursor-not-allowed',
    'shadow-md hover:shadow-lg active:shadow-sm',
    'cursor-pointer',
    // RMIKit ships no CSS reset, so neutralise browser <button> defaults here
    'border-0 p-0',
    '[font-family:var(--md-sys-typescale-font-family-base)]',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-primary-container text-on-primary-container',
          'hover:bg-primary-container/90',
          'active:bg-primary-container/80',
          'focus:ring-primary',
        ],
        secondary: [
          'bg-secondary-container text-on-secondary-container',
          'hover:bg-secondary-container/90',
          'active:bg-secondary-container/80',
          'focus:ring-secondary',
        ],
        tertiary: [
          'bg-tertiary-container text-on-tertiary-container',
          'hover:bg-tertiary-container/90',
          'active:bg-tertiary-container/80',
          'focus:ring-tertiary',
        ],
      },
      size: {
        small: 'h-10 w-10',
        medium: 'h-14 w-14',
        large: 'h-24 w-24',
      },
      extended: {
        true: 'w-auto',
        false: '',
      },
    },
    compoundVariants: [
      {
        size: 'small',
        extended: true,
        className: 'h-10 px-4 gap-2',
      },
      {
        size: 'medium',
        extended: true,
        className: 'h-14 px-6 gap-3',
      },
      {
        size: 'large',
        extended: true,
        className: 'h-24 px-8 gap-4',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'medium',
      extended: false,
    },
  }
)

export const fabIconStyles = cva('flex-shrink-0', {
  variants: {
    size: {
      small: 'h-5 w-5',
      medium: 'h-6 w-6',
      large: 'h-8 w-8',
    },
  },
  defaultVariants: {
    size: 'medium',
  },
})

export const fabLabelStyles = cva('whitespace-nowrap', {
  variants: {
    size: {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg',
    },
  },
  defaultVariants: {
    size: 'medium',
  },
})
