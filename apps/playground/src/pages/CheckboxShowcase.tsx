import { useState } from 'react'
import { Checkbox } from '@react-material/core'

export function CheckboxShowcase() {
  const [checked, setChecked] = useState(false)
  const [checkedItems, setCheckedItems] = useState({
    notifications: true,
    emails: false,
    updates: true
  })
  const [formValues, setFormValues] = useState({
    terms: false,
    newsletter: false
  })
  const [formErrors, setFormErrors] = useState({
    terms: false
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formValues.terms) {
      setFormErrors({ terms: true })
      return
    }
    setFormErrors({ terms: false })
    alert('Form submitted successfully!')
  }

  const allChecked = Object.values(checkedItems).every(Boolean)
  const someChecked = Object.values(checkedItems).some(Boolean) && !allChecked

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
          Checkbox
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Checkboxes allow users to select one or more items from a set. They can be used to turn
          an option on or off, or to select multiple options from a list.
        </p>
      </div>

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
        <div className="flex flex-col gap-4">
          <Checkbox label="Small Checkbox" size="small" defaultChecked />
          <Checkbox label="Medium Checkbox" size="medium" defaultChecked />
          <Checkbox label="Large Checkbox" size="large" defaultChecked />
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
            Checkboxes with descriptive labels
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Checkbox label="Accept terms and conditions" />
          <Checkbox label="Subscribe to newsletter" />
          <Checkbox label="Remember me" defaultChecked />
          <Checkbox label="Enable notifications" />
        </div>
      </section>

      {/* Without Labels */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Without Labels
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Checkboxes can be used without labels
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <Checkbox size="small" />
          <Checkbox />
          <Checkbox size="large" />
          <Checkbox defaultChecked />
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
            Checkboxes can show error states for validation
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Checkbox label="This field has an error" error />
          <Checkbox label="This field is also in error state" error defaultChecked />
        </div>
      </section>

      {/* Indeterminate State */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Indeterminate State
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Checkboxes can have an indeterminate state for partial selections
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Checkbox
            label="Select All"
            checked={allChecked}
            indeterminate={someChecked}
            onChange={(e) => {
              const newValue = e.target.checked
              setCheckedItems({
                notifications: newValue,
                emails: newValue,
                updates: newValue
              })
            }}
          />
          <div className="ml-8 flex flex-col gap-3">
            <Checkbox
              label="Notifications"
              checked={checkedItems.notifications}
              onChange={(e) =>
                setCheckedItems((prev) => ({ ...prev, notifications: e.target.checked }))
              }
            />
            <Checkbox
              label="Emails"
              checked={checkedItems.emails}
              onChange={(e) =>
                setCheckedItems((prev) => ({ ...prev, emails: e.target.checked }))
              }
            />
            <Checkbox
              label="Updates"
              checked={checkedItems.updates}
              onChange={(e) =>
                setCheckedItems((prev) => ({ ...prev, updates: e.target.checked }))
              }
            />
          </div>
        </div>
      </section>

      {/* Disabled State */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Disabled State
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Disabled checkboxes cannot be interacted with
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Checkbox label="Disabled unchecked" disabled />
          <Checkbox label="Disabled checked" disabled defaultChecked />
          <Checkbox label="Disabled indeterminate" disabled indeterminate />
        </div>
      </section>

      {/* Controlled Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Controlled Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Checkbox with controlled state
          </p>
        </div>
        <div className="space-y-4">
          <Checkbox
            label="Controlled Checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <div
            className="p-4 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <p className="font-medium mb-2">Current State:</p>
            <p className="opacity-70">{checked ? 'Checked' : 'Unchecked'}</p>
          </div>
        </div>
      </section>

      {/* Form Validation Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Form Validation Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            A form with checkbox validation
          </p>
        </div>
        <form
          className="space-y-4 max-w-md p-6 rounded-lg"
          style={{
            backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
            color: 'oklch(var(--md-sys-color-on-secondary-container))'
          }}
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-4">
            <Checkbox
              label="I agree to the terms and conditions *"
              checked={formValues.terms}
              error={formErrors.terms}
              onChange={(e) => {
                setFormValues((prev) => ({ ...prev, terms: e.target.checked }))
                setFormErrors({ terms: false })
              }}
            />
            {formErrors.terms && (
              <p
                className="text-sm ml-8 -mt-2"
                style={{ color: 'oklch(var(--md-sys-color-error))' }}
              >
                You must accept the terms and conditions
              </p>
            )}
            <Checkbox
              label="Subscribe to our newsletter"
              checked={formValues.newsletter}
              onChange={(e) =>
                setFormValues((prev) => ({ ...prev, newsletter: e.target.checked }))
              }
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2 rounded-full font-medium transition-colors"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-primary))',
              color: 'oklch(var(--md-sys-color-on-primary))'
            }}
          >
            Submit
          </button>
        </form>
      </section>

      {/* Use Cases */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Common Use Cases
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Typical scenarios for checkbox usage
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Preferences
            </h3>
            <div className="flex flex-col gap-3">
              <Checkbox label="Enable dark mode" defaultChecked />
              <Checkbox label="Show notifications" defaultChecked />
              <Checkbox label="Auto-save changes" />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Features
            </h3>
            <div className="flex flex-col gap-3">
              <Checkbox label="Include documentation" defaultChecked />
              <Checkbox label="Include examples" defaultChecked />
              <Checkbox label="Include test files" />
              <Checkbox label="Include configuration files" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
