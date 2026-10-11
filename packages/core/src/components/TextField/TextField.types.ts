import { InputHTMLAttributes } from 'react'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * The variant of the text field
   * @default 'filled'
   */
  variant?: 'filled' | 'outlined'

  /**
   * The size of the text field
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large'

  /**
   * The label text for the text field
   */
  label?: string

  /**
   * Helper text displayed below the text field
   */
  helperText?: string

  /**
   * Error state
   */
  error?: boolean

  /**
   * Error message displayed when error is true
   */
  errorMessage?: string

  /**
   * If true, the text field will take up the full width of its container
   */
  fullWidth?: boolean

  /**
   * Icon to display at the start of the text field
   */
  startIcon?: React.ReactNode

  /**
   * Icon to display at the end of the text field
   */
  endIcon?: React.ReactNode
}
