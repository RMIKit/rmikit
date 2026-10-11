import { useState } from 'react'
import { Switch } from '@react-material/core'

export function SwitchShowcase() {
  const [checked, setChecked] = useState(false)
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    autoSave: false,
    analytics: true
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
          Switch
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Switches toggle the state of a single item on or off. They are the preferred way to adjust
          settings on mobile devices and are used to control binary options.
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
          <Switch label="Small Switch" size="small" defaultChecked />
          <Switch label="Medium Switch" size="medium" defaultChecked />
          <Switch label="Large Switch" size="large" defaultChecked />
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
            Switches with descriptive labels
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Switch label="Enable notifications" defaultChecked />
          <Switch label="Dark mode" />
          <Switch label="Auto-save changes" defaultChecked />
          <Switch label="Show in search results" />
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
            Switches can be used without labels
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <Switch size="small" />
          <Switch />
          <Switch size="large" />
          <Switch defaultChecked />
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
            Different switch states
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Switch label="Unchecked" />
          <Switch label="Checked" defaultChecked />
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
            Disabled switches cannot be interacted with
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Switch label="Disabled unchecked" disabled />
          <Switch label="Disabled checked" disabled checked />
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
            Switch with controlled state
          </p>
        </div>
        <div className="space-y-4">
          <Switch
            label="Controlled Switch"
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
            <p className="opacity-70">{checked ? 'On' : 'Off'}</p>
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
            An interactive settings panel with multiple switches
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
              Appearance
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p
                    className="font-medium"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Dark Mode
                  </p>
                  <p
                    className="text-sm opacity-60"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Use dark theme across the application
                  </p>
                </div>
                <Switch
                  checked={settings.darkMode}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, darkMode: e.target.checked }))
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
              className="text-lg font-semibold mb-4"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Notifications
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p
                    className="font-medium"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Push Notifications
                  </p>
                  <p
                    className="text-sm opacity-60"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Receive push notifications
                  </p>
                </div>
                <Switch
                  checked={settings.notifications}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, notifications: e.target.checked }))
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
              className="text-lg font-semibold mb-4"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Editor
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p
                    className="font-medium"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Auto-save
                  </p>
                  <p
                    className="text-sm opacity-60"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Automatically save changes as you type
                  </p>
                </div>
                <Switch
                  checked={settings.autoSave}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, autoSave: e.target.checked }))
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
              className="text-lg font-semibold mb-4"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Privacy
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p
                    className="font-medium"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Analytics
                  </p>
                  <p
                    className="text-sm opacity-60"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Help improve our service by sharing usage data
                  </p>
                </div>
                <Switch
                  checked={settings.analytics}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, analytics: e.target.checked }))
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
            Typical scenarios for switch usage
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Feature Toggles
            </h3>
            <div className="flex flex-col gap-3">
              <Switch label="Enable beta features" />
              <Switch label="Show advanced options" />
              <Switch label="Developer mode" />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Privacy Settings
            </h3>
            <div className="flex flex-col gap-3">
              <Switch label="Make profile public" defaultChecked />
              <Switch label="Allow comments" defaultChecked />
              <Switch label="Share activity status" />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Communication
            </h3>
            <div className="flex flex-col gap-3">
              <Switch label="Email notifications" defaultChecked />
              <Switch label="SMS notifications" />
              <Switch label="Desktop notifications" defaultChecked />
              <Switch label="Weekly digest" defaultChecked />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
