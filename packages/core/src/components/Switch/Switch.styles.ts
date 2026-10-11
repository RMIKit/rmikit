import { cva } from 'class-variance-authority'

export const switchContainerVariants = cva(['inline-flex', 'items-center', 'gap-3'])

export const switchTrackVariants = cva(
  [
    'relative',
    'inline-block',
    'rounded-full',
    'transition-all duration-200',
    'cursor-pointer'
  ],
  {
    variants: {
      size: {
        small: 'w-10 h-5',
        medium: 'w-12 h-6',
        large: 'w-14 h-7'
      },
      checked: {
        true: 'bg-[oklch(var(--md-sys-color-primary))]',
        false: 'bg-[oklch(var(--md-sys-color-surface-variant))] border-2 border-[oklch(var(--md-sys-color-outline))]'
      },
      disabled: {
        true: 'opacity-60 cursor-not-allowed',
        false: ''
      }
    },
    defaultVariants: {
      size: 'medium',
      checked: false,
      disabled: false
    }
  }
)

export const switchThumbVariants = cva(
  [
    'absolute',
    'top-1/2',
    '-translate-y-1/2',
    'bg-white',
    'rounded-full',
    'transition-all duration-200',
    'shadow-md'
  ],
  {
    variants: {
      size: {
        small: 'w-3 h-3',
        medium: 'w-4 h-4',
        large: 'w-5 h-5'
      },
      checked: {
        true: '',
        false: 'left-1'
      }
    },
    compoundVariants: [
      { size: 'small', checked: true, className: 'left-6' },
      { size: 'medium', checked: true, className: 'left-7' },
      { size: 'large', checked: true, className: 'left-8' }
    ],
    defaultVariants: {
      size: 'medium',
      checked: false
    }
  }
)

export const switchLabelVariants = cva(['cursor-pointer'], {
  variants: {
    size: {
      small: 'text-sm',
      medium: 'text-base',
      large: 'text-lg'
    }
  },
  defaultVariants: {
    size: 'medium'
  }
})
