import { ButtonHTMLAttributes, ReactNode } from 'react'

export interface FABProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary'
  size?: 'small' | 'medium' | 'large'
  icon: ReactNode
  label?: string
  extended?: boolean
}
