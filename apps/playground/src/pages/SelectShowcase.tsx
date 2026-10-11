import { useState } from 'react'
import { Select } from '@react-material/core'
import type { SelectOption } from '@react-material/core'

const countries: SelectOption[] = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'in', label: 'India' }
]

const sizes: SelectOption[] = [
  { value: 'xs', label: 'Extra Small' },
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
  { value: 'xl', label: 'Extra Large' }
]

const priorities: SelectOption[] = [
  { value: 'low', label: 'Low Priority' },
  { value: 'medium', label: 'Medium Priority' },
  { value: 'high', label: 'High Priority' },
  { value: 'urgent', label: 'Urgent', disabled: true }
]

export function SelectShowcase() {
  const [selectedCountry, setSelectedCountry] = useState('us')
  const [selectedSize, setSelectedSize] = useState('m')
  const [validation, setValidation] = useState('')

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1
          className="text-5xl font-bold mb-4"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Select
        </h1>
        <p
          className="text-xl opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Material Design 3 Select component with filled and outlined variants
        </p>
      </div>

      {/* Variants */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Variants
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Filled (Default)</h3>
            <Select
              label="Country"
              options={countries}
              defaultValue="us"
              helperText="Select your country"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Outlined</h3>
            <Select
              variant="outlined"
              label="Country"
              options={countries}
              defaultValue="uk"
              helperText="Select your country"
            />
          </div>
        </div>
      </section>

      {/* Sizes */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Sizes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Small</h3>
            <Select
              size="small"
              label="Size"
              options={sizes}
              defaultValue="s"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Medium (Default)</h3>
            <Select
              size="medium"
              label="Size"
              options={sizes}
              defaultValue="m"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Large</h3>
            <Select
              size="large"
              label="Size"
              options={sizes}
              defaultValue="l"
            />
          </div>
        </div>
      </section>

      {/* States */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          States
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Error State</h3>
            <Select
              label="Priority"
              options={priorities}
              error
              errorMessage="This field is required"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Disabled State</h3>
            <Select
              label="Country"
              options={countries}
              disabled
              defaultValue="us"
              helperText="This field is disabled"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">With Disabled Options</h3>
            <Select
              label="Priority"
              options={priorities}
              defaultValue="medium"
              helperText="Some options may be disabled"
            />
          </div>
        </div>
      </section>

      {/* Controlled Select */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Controlled Component
        </h2>
        <div className="max-w-md">
          <Select
            label="Choose a country"
            options={countries}
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            helperText={`Selected: ${countries.find(c => c.value === selectedCountry)?.label}`}
          />
          <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: 'oklch(var(--md-sys-color-surface-variant))' }}>
            <p className="font-medium">Selected Value: {selectedCountry}</p>
          </div>
        </div>
      </section>

      {/* Validation Example */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Form Validation
        </h2>
        <div className="max-w-md space-y-4">
          <Select
            label="Size preference"
            options={sizes}
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            helperText="Choose your preferred size"
          />
          <Select
            variant="outlined"
            label="Email validation"
            options={[
              { value: '', label: '-- Select validation type --' },
              { value: 'required', label: 'Required' },
              { value: 'optional', label: 'Optional' },
              { value: 'strict', label: 'Strict validation' }
            ]}
            value={validation}
            onChange={(e) => setValidation(e.target.value)}
            error={validation === ''}
            errorMessage={validation === '' ? 'Please select a validation type' : undefined}
          />
        </div>
      </section>

      {/* Full Width */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Full Width
        </h2>
        <div className="space-y-4">
          <Select
            fullWidth
            label="Country"
            options={countries}
            defaultValue="us"
            helperText="This select takes up the full width of its container"
          />
          <Select
            fullWidth
            variant="outlined"
            label="Size"
            options={sizes}
            defaultValue="m"
          />
        </div>
      </section>
    </div>
  )
}
