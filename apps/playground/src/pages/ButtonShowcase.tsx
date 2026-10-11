import { Button } from '@react-material/core'

export function ButtonShowcase() {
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
          Button
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Common buttons (text, filled, and outlined) are used for lower emphasis actions,
          while elevated and filled tonal buttons are used for high emphasis.
        </p>
      </div>

      {/* Variants - Primary */}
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
            Five button variants with different levels of emphasis
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button variant="filled">Filled</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="text">Text</Button>
          <Button variant="elevated">Elevated</Button>
          <Button variant="tonal">Tonal</Button>
        </div>
      </section>

      {/* Color Variants */}
      <section className="space-y-6">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Color Variants
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Primary, secondary, and tertiary color schemes
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Primary
            </h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="filled">Filled</Button>
              <Button variant="outlined">Outlined</Button>
              <Button variant="text">Text</Button>
              <Button variant="elevated">Elevated</Button>
              <Button variant="tonal">Tonal</Button>
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Secondary
            </h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="filled-secondary">Filled</Button>
              <Button variant="outlined-secondary">Outlined</Button>
              <Button variant="text-secondary">Text</Button>
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Tertiary
            </h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="filled-tertiary">Filled</Button>
              <Button variant="outlined-tertiary">Outlined</Button>
              <Button variant="text-tertiary">Text</Button>
              <Button variant="tonal-tertiary">Tonal</Button>
            </div>
          </div>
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
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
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
            Add icons to the start or end of buttons
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button startIcon={<span>📧</span>}>Send Email</Button>
          <Button endIcon={<span>➡️</span>}>Next</Button>
          <Button startIcon={<span>⬇️</span>} endIcon={<span>📄</span>}>
            Download PDF
          </Button>
          <Button variant="outlined" startIcon={<span>🔍</span>}>
            Search
          </Button>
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
            Default, disabled, and loading states
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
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
            Buttons can span the full width of their container
          </p>
        </div>
        <Button fullWidth>Full Width Button</Button>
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
            Try clicking these buttons
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button onClick={() => alert('Filled button clicked!')}>
            Click Me
          </Button>
          <Button variant="outlined" onClick={() => alert('Outlined button clicked!')}>
            Click Me
          </Button>
          <Button variant="tonal" onClick={() => alert('Tonal button clicked!')}>
            Click Me
          </Button>
        </div>
      </section>
    </div>
  )
}
