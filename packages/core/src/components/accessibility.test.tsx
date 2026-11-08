import { describe, it, expect, vi } from 'vitest'
import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import { Button, Checkbox, Chip, Select, Slider, Switch, TextField } from '../index'

describe('TextField', () => {
  it('links the label, helper text and error state to the input', () => {
    render(<TextField label="Email" helperText="We never share it" error errorMessage="Required" />)
    const input = screen.getByLabelText('Email')
    expect(input.tagName).toBe('INPUT')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Required')
  })

  it('respects a caller-supplied id and aria-describedby', () => {
    render(
      <>
        <span id="extra">Extra hint</span>
        <TextField id="email" label="Email" helperText="Helper" aria-describedby="extra" />
      </>
    )
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('id', 'email')
    expect(input).toHaveAccessibleDescription('Extra hint Helper')
  })
})

describe('Select', () => {
  it('links the label to the select', () => {
    render(<Select label="Country" options={[{ value: 'in', label: 'India' }]} />)
    expect(screen.getByLabelText('Country').tagName).toBe('SELECT')
  })
})

describe('Slider', () => {
  it('links the label to the range input', () => {
    render(<Slider label="Volume" defaultValue={10} />)
    expect(screen.getByLabelText('Volume')).toHaveAttribute('type', 'range')
  })
})

describe('Switch', () => {
  it('is exposed as a switch and toggles', async () => {
    render(<Switch label="Wi-Fi" />)
    const sw = screen.getByRole('switch', { name: 'Wi-Fi' })
    expect(sw).not.toBeChecked()
    await userEvent.click(sw)
    expect(sw).toBeChecked()
  })

  it('forwards className to the root element', () => {
    const { container } = render(<Switch label="x" className="custom-class" />)
    expect(container.firstElementChild).toHaveClass('custom-class')
  })
})

describe('Checkbox', () => {
  it('applies indeterminate with an object ref', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Checkbox label="All" indeterminate ref={ref} />)
    expect(ref.current?.indeterminate).toBe(true)
  })

  it('applies indeterminate with a callback ref', () => {
    let node: HTMLInputElement | null = null
    render(<Checkbox label="All" indeterminate ref={(el) => (node = el)} />)
    expect(node).not.toBeNull()
    expect(node!.indeterminate).toBe(true)
  })
})

describe('Chip', () => {
  it('delete button does not submit a surrounding form', async () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault())
    const onDelete = vi.fn()
    render(
      <form onSubmit={onSubmit}>
        <Chip label="React" onDelete={onDelete} />
      </form>
    )
    await userEvent.click(screen.getByRole('button', { name: 'Remove React' }))
    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('is keyboard operable when clickable', async () => {
    const onClick = vi.fn()
    render(<Chip label="Filter" selected onClick={onClick} />)
    const chip = screen.getByRole('button', { name: 'Filter' })
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    chip.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('is not focusable or clickable when disabled', async () => {
    const onClick = vi.fn()
    render(<Chip label="Off" disabled onClick={onClick} />)
    const chip = screen.getByRole('button', { name: 'Off' })
    expect(chip).not.toHaveAttribute('tabindex')
    await userEvent.click(chip)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('is a plain element when not clickable', () => {
    render(<Chip label="Static" />)
    expect(screen.queryByRole('button')).toBeNull()
  })
})

describe('Button', () => {
  it('is busy and disabled while loading', () => {
    render(<Button loading>Save</Button>)
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toBeDisabled()
  })
})
