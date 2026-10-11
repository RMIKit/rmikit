import { useState } from 'react'
import { TextField } from '@react-material/core'

export function TextFieldShowcase() {
  const [value, setValue] = useState('')
  const [errorValue, setErrorValue] = useState('')

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1
          className="text-4xl font-bold mb-3"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Text Field
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Text fields let users enter and edit text. They typically appear in forms and dialogs.
        </p>
      </div>

      {/* Variants */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Variants
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Two variants: filled and outlined
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <TextField variant="filled" placeholder="Filled" />
          <TextField variant="outlined" placeholder="Outlined" />
        </div>
      </section>

      {/* With Labels */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            With Labels
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Text fields with descriptive labels
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <TextField variant="filled" label="Email" placeholder="Enter your email" />
          <TextField variant="outlined" label="Username" placeholder="Enter your username" />
        </div>
      </section>

      {/* Sizes */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Sizes
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Three sizes available: small, medium (default), and large
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <TextField size="small" label="Small" placeholder="Small text field" />
          <TextField size="medium" label="Medium" placeholder="Medium text field" />
          <TextField size="large" label="Large" placeholder="Large text field" />
        </div>
      </section>

      {/* With Helper Text */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            With Helper Text
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Helper text provides additional context
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <TextField
            label="Password"
            type="password"
            helperText="Must be at least 8 characters"
            placeholder="Enter your password"
          />
          <TextField
            variant="outlined"
            label="Phone"
            type="tel"
            helperText="Format: (123) 456-7890"
            placeholder="(123) 456-7890"
          />
        </div>
      </section>

      {/* With Icons */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            With Icons
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Add icons to the start or end of text fields
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <TextField
            label="Search"
            placeholder="Search..."
            startIcon={<span>🔍</span>}
          />
          <TextField
            variant="outlined"
            label="Email"
            type="email"
            placeholder="you@example.com"
            startIcon={<span>📧</span>}
          />
          <TextField
            label="Website"
            placeholder="https://example.com"
            endIcon={<span>🔗</span>}
          />
        </div>
      </section>

      {/* Error State */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Error State
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Text fields can show error states with custom error messages
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <TextField
            label="Email"
            error
            errorMessage="Please enter a valid email"
            defaultValue="invalid-email"
          />
          <TextField
            variant="outlined"
            label="Username"
            error
            errorMessage="Username is already taken"
            defaultValue="admin"
          />
        </div>
      </section>

      {/* States */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            States
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Default, disabled, and readonly states
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <TextField label="Default" placeholder="Type something..." />
          <TextField label="Disabled" placeholder="Disabled" disabled />
          <TextField label="Readonly" defaultValue="Read only value" readOnly />
        </div>
      </section>

      {/* Full Width */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Full Width
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Text fields can span the full width of their container
          </p>
        </div>
        <TextField
          fullWidth
          label="Full Width Text Field"
          placeholder="This text field spans the full width"
          helperText="Helper text for full width text field"
        />
      </section>

      {/* Interactive Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Interactive Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Try typing in these fields
          </p>
        </div>
        <div className="space-y-4">
          <TextField
            fullWidth
            label="Controlled Input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            helperText={`You typed: ${value || '(nothing yet)'}`}
            placeholder="Start typing..."
          />
          <TextField
            fullWidth
            variant="outlined"
            label="Validation Example"
            value={errorValue}
            onChange={(e) => setErrorValue(e.target.value)}
            error={errorValue.length > 0 && errorValue.length < 3}
            errorMessage={
              errorValue.length > 0 && errorValue.length < 3
                ? 'Must be at least 3 characters'
                : undefined
            }
            helperText={
              errorValue.length >= 3 ? 'Looks good!' : 'Enter at least 3 characters'
            }
            placeholder="Type something..."
          />
        </div>
      </section>

      {/* Form Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Form Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            A complete form layout with multiple text fields
          </p>
        </div>
        <form className="space-y-4 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
          <TextField
            fullWidth
            label="First Name"
            placeholder="John"
            helperText="Enter your first name"
          />
          <TextField
            fullWidth
            label="Last Name"
            placeholder="Doe"
            helperText="Enter your last name"
          />
          <TextField
            fullWidth
            type="email"
            label="Email"
            placeholder="john.doe@example.com"
            startIcon={<span>📧</span>}
            helperText="We'll never share your email"
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            placeholder="••••••••"
            helperText="Must be at least 8 characters"
          />
          <TextField
            fullWidth
            variant="outlined"
            label="Bio"
            placeholder="Tell us about yourself..."
            helperText="Optional: Share a bit about yourself"
          />
        </form>
      </section>
    </div>
  )
}
