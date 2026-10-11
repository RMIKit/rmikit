import { SelectHTMLAttributes } from 'react'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  variant?: 'filled' | 'outlined'
  size?: 'small' | 'medium' | 'large'
  label?: string
  helperText?: string
  error?: boolean
  errorMessage?: string
  fullWidth?: boolean
  options: SelectOption[]
}
