import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import { Button } from './Button'

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('handles click events', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)

    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders with different variants', () => {
    const { rerender } = render(<Button variant="filled">Filled</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-[oklch(var(--md-sys-color-primary))]')

    rerender(<Button variant="outlined">Outlined</Button>)
    expect(screen.getByRole('button')).toHaveClass('border-2')

    rerender(<Button variant="text">Text</Button>)
    expect(screen.getByRole('button')).toHaveClass('text-[oklch(var(--md-sys-color-primary))]')
  })

  it('renders with different sizes', () => {
    const { rerender } = render(<Button size="small">Small</Button>)
    expect(screen.getByRole('button')).toHaveClass('text-sm')

    rerender(<Button size="medium">Medium</Button>)
    expect(screen.getByRole('button')).toHaveClass('text-base')

    rerender(<Button size="large">Large</Button>)
    expect(screen.getByRole('button')).toHaveClass('text-lg')
  })

  it('disables the button when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('disables the button when loading prop is true', () => {
    render(<Button loading>Loading</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('shows loading indicator when loading', () => {
    render(<Button loading>Loading</Button>)
    const button = screen.getByRole('button', { name: 'Loading' })
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button.querySelector('.animate-spin')).not.toBeNull()
  })

  it('renders with start icon', () => {
    render(<Button startIcon={<span data-testid="start-icon">👈</span>}>Button</Button>)
    expect(screen.getByTestId('start-icon')).toBeInTheDocument()
  })

  it('renders with end icon', () => {
    render(<Button endIcon={<span data-testid="end-icon">👉</span>}>Button</Button>)
    expect(screen.getByTestId('end-icon')).toBeInTheDocument()
  })

  it('renders full width when fullWidth prop is true', () => {
    render(<Button fullWidth>Full Width</Button>)
    expect(screen.getByRole('button')).toHaveClass('w-full')
  })

  it('forwards ref correctly', () => {
    const ref = { current: null }
    render(<Button ref={ref}>Button</Button>)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })

  it('applies custom className', () => {
    render(<Button className="custom-class">Button</Button>)
    expect(screen.getByRole('button')).toHaveClass('custom-class')
  })
})
