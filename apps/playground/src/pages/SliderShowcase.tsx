import { useState } from 'react'
import { Slider } from '@react-material/core'

export function SliderShowcase() {
  const [value, setValue] = useState(50)
  const [settings, setSettings] = useState({
    volume: 75,
    brightness: 60,
    contrast: 50
  })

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
          Slider
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Sliders allow users to make selections from a range of values. They are ideal for
          adjusting settings such as volume, brightness, or applying image filters.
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
        <div className="space-y-6 max-w-md">
          <div>
            <p
              className="text-sm mb-2 opacity-70"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Small
            </p>
            <Slider size="small" defaultValue={30} />
          </div>
          <div>
            <p
              className="text-sm mb-2 opacity-70"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Medium
            </p>
            <Slider size="medium" defaultValue={50} />
          </div>
          <div>
            <p
              className="text-sm mb-2 opacity-70"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Large
            </p>
            <Slider size="large" defaultValue={70} />
          </div>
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
            Sliders with descriptive labels
          </p>
        </div>
        <div className="space-y-6 max-w-md">
          <Slider label="Volume" defaultValue={75} />
          <Slider label="Brightness" defaultValue={60} />
          <Slider label="Temperature" defaultValue={50} />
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
            Sliders can be used without labels
          </p>
        </div>
        <div className="space-y-6 max-w-md">
          <Slider defaultValue={25} />
          <Slider defaultValue={50} />
          <Slider defaultValue={75} />
        </div>
      </section>

      {/* With Value Display */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            With Value Display
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Show the current value alongside the slider
          </p>
        </div>
        <div className="space-y-6 max-w-md">
          <Slider label="Opacity" defaultValue={80} showValue />
          <Slider label="Zoom" defaultValue={100} showValue />
          <Slider label="Quality" defaultValue={85} showValue />
        </div>
      </section>

      {/* Min, Max, and Step */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Min, Max, and Step Values
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Customize the range and increment values
          </p>
        </div>
        <div className="space-y-6 max-w-md">
          <div>
            <Slider label="Temperature (0-100)" min={0} max={100} defaultValue={72} showValue />
          </div>
          <div>
            <Slider label="Price ($10-$500)" min={10} max={500} step={10} defaultValue={150} showValue />
          </div>
          <div>
            <Slider label="Rating (0-5)" min={0} max={5} step={0.5} defaultValue={3.5} showValue />
          </div>
          <div>
            <Slider label="Volume (-50 to 50)" min={-50} max={50} step={5} defaultValue={0} showValue />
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
            Disabled sliders cannot be interacted with
          </p>
        </div>
        <div className="space-y-6 max-w-md">
          <Slider label="Disabled slider" defaultValue={50} disabled />
          <Slider label="Disabled with value" defaultValue={75} disabled showValue />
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
            Slider with controlled state and live value display
          </p>
        </div>
        <div className="space-y-4 max-w-md">
          <Slider
            label="Controlled Slider"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            showValue
          />
          <div
            className="p-6 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <p className="font-medium mb-2">Current Value:</p>
            <p className="text-3xl font-bold" style={{ color: 'oklch(var(--md-sys-color-primary))' }}>
              {value}%
            </p>
            <div className="mt-4 space-y-2">
              <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'oklch(var(--md-sys-color-surface))' }}>
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${value}%`,
                    backgroundColor: 'oklch(var(--md-sys-color-primary))'
                  }}
                />
              </div>
              <p className="text-sm opacity-60">Visual representation of the slider value</p>
            </div>
          </div>
        </div>
      </section>

      {/* Settings Panel Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Settings Panel Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Multiple sliders in a settings panel for volume, brightness, and contrast
          </p>
        </div>
        <div
          className="max-w-lg p-6 rounded-lg space-y-6"
          style={{
            backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
            color: 'oklch(var(--md-sys-color-on-secondary-container))'
          }}
        >
          <div>
            <h3
              className="text-lg font-semibold mb-4"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Audio & Display Settings
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🔊</span>
                    <p
                      className="font-medium"
                      style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                    >
                      Volume
                    </p>
                  </div>
                  <p
                    className="text-sm font-mono font-semibold"
                    style={{ color: 'oklch(var(--md-sys-color-primary))' }}
                  >
                    {settings.volume}%
                  </p>
                </div>
                <Slider
                  value={settings.volume}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, volume: Number(e.target.value) }))
                  }
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">☀️</span>
                    <p
                      className="font-medium"
                      style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                    >
                      Brightness
                    </p>
                  </div>
                  <p
                    className="text-sm font-mono font-semibold"
                    style={{ color: 'oklch(var(--md-sys-color-primary))' }}
                  >
                    {settings.brightness}%
                  </p>
                </div>
                <Slider
                  value={settings.brightness}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, brightness: Number(e.target.value) }))
                  }
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🎨</span>
                    <p
                      className="font-medium"
                      style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                    >
                      Contrast
                    </p>
                  </div>
                  <p
                    className="text-sm font-mono font-semibold"
                    style={{ color: 'oklch(var(--md-sys-color-primary))' }}
                  >
                    {settings.contrast}%
                  </p>
                </div>
                <Slider
                  value={settings.contrast}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, contrast: Number(e.target.value) }))
                  }
                />
              </div>
            </div>
          </div>

          <div
            className="border-t pt-6"
            style={{ borderColor: 'oklch(var(--md-sys-color-outline) / 0.2)' }}
          >
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Preview
            </h3>
            <div
              className="p-6 rounded-lg"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-surface))',
                filter: `brightness(${settings.brightness}%) contrast(${settings.contrast}%)`
              }}
            >
              <p
                className="font-medium mb-2"
                style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
              >
                Sample Content
              </p>
              <p
                className="text-sm opacity-70"
                style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
              >
                This preview demonstrates how brightness and contrast settings affect the display.
                Adjust the sliders above to see the changes in real-time.
              </p>
            </div>
          </div>

          <div
            className="border-t pt-6"
            style={{ borderColor: 'oklch(var(--md-sys-color-outline) / 0.2)' }}
          >
            <h3
              className="text-lg font-semibold mb-3"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Current Settings
            </h3>
            <div
              className="p-4 rounded-lg font-mono text-sm"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-surface))',
                color: 'oklch(var(--md-sys-color-on-surface))'
              }}
            >
              <pre>{JSON.stringify(settings, null, 2)}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Common Use Cases */}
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
            Typical scenarios for slider usage
          </p>
        </div>
        <div className="space-y-6 max-w-md">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Media Controls
            </h3>
            <div className="space-y-4">
              <Slider label="Playback speed" min={0.5} max={2} step={0.25} defaultValue={1} showValue />
              <Slider label="Bass" min={-10} max={10} defaultValue={0} showValue />
              <Slider label="Treble" min={-10} max={10} defaultValue={0} showValue />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Image Editing
            </h3>
            <div className="space-y-4">
              <Slider label="Saturation" defaultValue={50} showValue />
              <Slider label="Hue" min={0} max={360} defaultValue={180} showValue />
              <Slider label="Blur" min={0} max={10} defaultValue={0} showValue />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Filters & Preferences
            </h3>
            <div className="space-y-4">
              <Slider label="Price range" min={0} max={1000} step={50} defaultValue={500} showValue />
              <Slider label="Distance (km)" min={0} max={50} step={5} defaultValue={10} showValue />
              <Slider label="Experience (years)" min={0} max={20} defaultValue={5} showValue />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
