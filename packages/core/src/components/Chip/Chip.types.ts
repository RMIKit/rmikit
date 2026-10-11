import { HTMLAttributes, ReactNode } from 'react'

export interface ChipProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  variant?: 'filled' | 'outlined'
  size?: 'small' | 'medium' | 'large'
  label: string
  icon?: ReactNode
  onDelete?: () => void
  selected?: boolean
  disabled?: boolean
}
