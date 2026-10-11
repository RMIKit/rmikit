import { useState } from 'react'
import { Radio } from '@react-material/core'

export function RadioShowcase() {
  const [selectedValue, setSelectedValue] = useState('option1')
  const [paymentMethod, setPaymentMethod] = useState('credit-card')
  const [formData, setFormData] = useState({
    plan: '',
    delivery: ''
  })
  const [formError, setFormError] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.plan || !formData.delivery) {
      setFormError(true)
      return
    }
    setFormError(false)
    alert(`Form submitted!\nPlan: ${formData.plan}\nDelivery: ${formData.delivery}`)
  }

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
          Radio
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Radio buttons allow users to select one option from a set. Use radio buttons when only
          one choice is allowed, and the user should see all available options.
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
          <Radio label="Small Radio" size="small" name="size-demo" defaultChecked />
          <Radio label="Medium Radio" size="medium" name="size-demo" />
          <Radio label="Large Radio" size="large" name="size-demo" />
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
            Radio buttons with descriptive labels
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Radio label="Option 1" name="label-demo" defaultChecked />
          <Radio label="Option 2" name="label-demo" />
          <Radio label="Option 3" name="label-demo" />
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
            Radio buttons can be used without labels
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <Radio size="small" name="no-label" />
          <Radio name="no-label" defaultChecked />
          <Radio size="large" name="no-label" />
        </div>
      </section>

      {/* Radio Groups */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Radio Groups
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Related radio buttons should share the same name attribute
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Choose your plan
            </h3>
            <div className="flex flex-col gap-3">
              <Radio label="Free - $0/month" name="plan" defaultChecked />
              <Radio label="Pro - $9.99/month" name="plan" />
              <Radio label="Enterprise - $29.99/month" name="plan" />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Delivery method
            </h3>
            <div className="flex flex-col gap-3">
              <Radio label="Standard Shipping (5-7 days)" name="delivery" defaultChecked />
              <Radio label="Express Shipping (2-3 days)" name="delivery" />
              <Radio label="Overnight Shipping (1 day)" name="delivery" />
            </div>
          </div>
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
            Radio buttons can show error states for validation
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Radio label="This field has an error" error name="error-demo" />
          <Radio label="This field is also in error state" error name="error-demo" defaultChecked />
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
            Disabled radio buttons cannot be interacted with
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Radio label="Disabled unchecked" disabled name="disabled-demo" />
          <Radio label="Disabled checked" disabled defaultChecked name="disabled-demo" />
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
            Radio buttons with controlled state
          </p>
        </div>
        <div className="space-y-4">
          <div className="flex flex-col gap-3">
            <Radio
              label="Option 1"
              name="controlled"
              value="option1"
              checked={selectedValue === 'option1'}
              onChange={(e) => setSelectedValue(e.target.value)}
            />
            <Radio
              label="Option 2"
              name="controlled"
              value="option2"
              checked={selectedValue === 'option2'}
              onChange={(e) => setSelectedValue(e.target.value)}
            />
            <Radio
              label="Option 3"
              name="controlled"
              value="option3"
              checked={selectedValue === 'option3'}
              onChange={(e) => setSelectedValue(e.target.value)}
            />
          </div>
          <div
            className="p-4 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <p className="font-medium mb-2">Selected Value:</p>
            <p className="opacity-70">{selectedValue}</p>
          </div>
        </div>
      </section>

      {/* Payment Method Example */}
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
            Payment method selection with controlled state
          </p>
        </div>
        <div className="space-y-4">
          <div className="flex flex-col gap-3">
            <Radio
              label="💳 Credit Card"
              name="payment"
              value="credit-card"
              checked={paymentMethod === 'credit-card'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <Radio
              label="💰 PayPal"
              name="payment"
              value="paypal"
              checked={paymentMethod === 'paypal'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <Radio
              label="🏦 Bank Transfer"
              name="payment"
              value="bank-transfer"
              checked={paymentMethod === 'bank-transfer'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <Radio
              label="₿ Cryptocurrency"
              name="payment"
              value="crypto"
              checked={paymentMethod === 'crypto'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
          </div>
          <div
            className="p-4 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <p className="font-medium mb-2">Selected Payment Method:</p>
            <p className="opacity-70 capitalize">
              {paymentMethod.replace('-', ' ')}
            </p>
          </div>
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
            A complete form with radio button groups and validation
          </p>
        </div>
        <form
          className="space-y-6 max-w-lg p-6 rounded-lg"
          style={{
            backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
            color: 'oklch(var(--md-sys-color-on-secondary-container))'
          }}
          onSubmit={handleFormSubmit}
        >
          <div>
            <h3
              className="text-lg font-medium mb-3"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Select your plan *
            </h3>
            <div className="flex flex-col gap-3">
              <Radio
                label="Starter - Free"
                name="form-plan"
                value="starter"
                checked={formData.plan === 'starter'}
                error={formError && !formData.plan}
                onChange={(e) => setFormData((prev) => ({ ...prev, plan: e.target.value }))}
              />
              <Radio
                label="Professional - $19/month"
                name="form-plan"
                value="professional"
                checked={formData.plan === 'professional'}
                error={formError && !formData.plan}
                onChange={(e) => setFormData((prev) => ({ ...prev, plan: e.target.value }))}
              />
              <Radio
                label="Enterprise - Custom pricing"
                name="form-plan"
                value="enterprise"
                checked={formData.plan === 'enterprise'}
                error={formError && !formData.plan}
                onChange={(e) => setFormData((prev) => ({ ...prev, plan: e.target.value }))}
              />
            </div>
            {formError && !formData.plan && (
              <p
                className="text-sm mt-2 ml-1"
                style={{ color: 'oklch(var(--md-sys-color-error))' }}
              >
                Please select a plan
              </p>
            )}
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Preferred delivery time *
            </h3>
            <div className="flex flex-col gap-3">
              <Radio
                label="Morning (8AM - 12PM)"
                name="form-delivery"
                value="morning"
                checked={formData.delivery === 'morning'}
                error={formError && !formData.delivery}
                onChange={(e) => setFormData((prev) => ({ ...prev, delivery: e.target.value }))}
              />
              <Radio
                label="Afternoon (12PM - 5PM)"
                name="form-delivery"
                value="afternoon"
                checked={formData.delivery === 'afternoon'}
                error={formError && !formData.delivery}
                onChange={(e) => setFormData((prev) => ({ ...prev, delivery: e.target.value }))}
              />
              <Radio
                label="Evening (5PM - 9PM)"
                name="form-delivery"
                value="evening"
                checked={formData.delivery === 'evening'}
                error={formError && !formData.delivery}
                onChange={(e) => setFormData((prev) => ({ ...prev, delivery: e.target.value }))}
              />
            </div>
            {formError && !formData.delivery && (
              <p
                className="text-sm mt-2 ml-1"
                style={{ color: 'oklch(var(--md-sys-color-error))' }}
              >
                Please select a delivery time
              </p>
            )}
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

      {/* Best Practices */}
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
            Typical scenarios for radio button usage
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Gender Selection
            </h3>
            <div className="flex flex-col gap-3">
              <Radio label="Male" name="gender" />
              <Radio label="Female" name="gender" />
              <Radio label="Other" name="gender" />
              <Radio label="Prefer not to say" name="gender" defaultChecked />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Notification Preferences
            </h3>
            <div className="flex flex-col gap-3">
              <Radio label="All notifications" name="notifications" defaultChecked />
              <Radio label="Important only" name="notifications" />
              <Radio label="None" name="notifications" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
