import { cva } from 'class-variance-authority'

export const sliderContainerVariants = cva(['flex', 'flex-col', 'gap-2', 'w-full'])

export const sliderInputVariants = cva(
  [
    'w-full',
    'cursor-pointer',
    'transition-all duration-200',
    'appearance-none',
    'bg-transparent'
  ],
  {
    variants: {
      size: {
        small: '',
        medium: '',
        large: ''
      }
    },
    defaultVariants: {
      size: 'medium'
    }
  }
)

export const sliderLabelVariants = cva(['font-medium'], {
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
