import { HTMLAttributes } from 'react'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'filled' | 'outlined' | 'elevated'
  elevation?: 0 | 1 | 2 | 3 | 4 | 5
}
