import { useState } from 'react'
import { IconButton } from '@react-material/core'

export function IconButtonShowcase() {
  const [favorited, setFavorited] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [volume, setVolume] = useState(true)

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
          Icon Button
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Icon buttons help people take supplementary actions with a single tap. They are used
          for actions such as adding an item to favorites, refreshing content, or toggling settings.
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
            Three style variants: filled, outlined, and text
          </p>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <IconButton variant="filled" icon={<span>❤️</span>} />
          <IconButton variant="outlined" icon={<span>❤️</span>} />
          <IconButton variant="text" icon={<span>❤️</span>} />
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
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Filled
            </h3>
            <div className="flex flex-wrap items-center gap-4">
              <IconButton variant="filled" size="small" icon={<span>❤️</span>} />
              <IconButton variant="filled" size="medium" icon={<span>❤️</span>} />
              <IconButton variant="filled" size="large" icon={<span>❤️</span>} />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Outlined
            </h3>
            <div className="flex flex-wrap items-center gap-4">
              <IconButton variant="outlined" size="small" icon={<span>🔍</span>} />
              <IconButton variant="outlined" size="medium" icon={<span>🔍</span>} />
              <IconButton variant="outlined" size="large" icon={<span>🔍</span>} />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Text
            </h3>
            <div className="flex flex-wrap items-center gap-4">
              <IconButton variant="text" size="small" icon={<span>⚙️</span>} />
              <IconButton variant="text" size="medium" icon={<span>⚙️</span>} />
              <IconButton variant="text" size="large" icon={<span>⚙️</span>} />
            </div>
          </div>
        </div>
      </section>

      {/* Different Icons */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Different Icons
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Icon buttons can use different icons for various actions
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <IconButton icon={<span>❤️</span>} />
          <IconButton icon={<span>🔍</span>} />
          <IconButton icon={<span>⚙️</span>} />
          <IconButton icon={<span>🗑️</span>} />
          <IconButton icon={<span>✏️</span>} />
          <IconButton icon={<span>↻</span>} />
          <IconButton icon={<span>📌</span>} />
          <IconButton icon={<span>🔔</span>} />
          <IconButton icon={<span>⋮</span>} />
          <IconButton icon={<span>✓</span>} />
          <IconButton icon={<span>✕</span>} />
          <IconButton icon={<span>⬆️</span>} />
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
            Disabled icon buttons cannot be interacted with
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <IconButton variant="filled" icon={<span>❤️</span>} disabled />
          <IconButton variant="outlined" icon={<span>🔍</span>} disabled />
          <IconButton variant="text" icon={<span>⚙️</span>} disabled />
        </div>
      </section>

      {/* Toolbar Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Toolbar Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Icon buttons commonly used in toolbars and action bars
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Text Editor Toolbar
            </h3>
            <div
              className="p-4 rounded-lg"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <div className="flex flex-wrap gap-2">
                <IconButton variant="text" icon={<span>B</span>} />
                <IconButton variant="text" icon={<span>I</span>} />
                <IconButton variant="text" icon={<span>U</span>} />
                <div
                  className="w-px h-8 mx-2"
                  style={{ backgroundColor: 'oklch(var(--md-sys-color-outline) / 0.3)' }}
                />
                <IconButton variant="text" icon={<span>≡</span>} />
                <IconButton variant="text" icon={<span>≣</span>} />
                <IconButton variant="text" icon={<span>≢</span>} />
                <div
                  className="w-px h-8 mx-2"
                  style={{ backgroundColor: 'oklch(var(--md-sys-color-outline) / 0.3)' }}
                />
                <IconButton variant="text" icon={<span>🔗</span>} />
                <IconButton variant="text" icon={<span>🖼️</span>} />
                <IconButton variant="text" icon={<span>📎</span>} />
              </div>
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Media Player Controls
            </h3>
            <div
              className="p-4 rounded-lg"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <div className="flex flex-wrap gap-2 justify-center items-center">
                <IconButton variant="text" icon={<span>🔀</span>} />
                <IconButton variant="text" icon={<span>⏮</span>} />
                <IconButton variant="filled" size="large" icon={<span>▶️</span>} />
                <IconButton variant="text" icon={<span>⏭</span>} />
                <IconButton variant="text" icon={<span>🔁</span>} />
              </div>
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              App Header
            </h3>
            <div
              className="p-4 rounded-lg"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <IconButton variant="text" icon={<span>☰</span>} />
                  <p
                    className="text-xl font-semibold px-2 flex items-center"
                    style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
                  >
                    My App
                  </p>
                </div>
                <div className="flex gap-2">
                  <IconButton variant="text" icon={<span>🔍</span>} />
                  <IconButton variant="text" icon={<span>🔔</span>} />
                  <IconButton variant="text" icon={<span>⋮</span>} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Groups */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Action Groups
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Related icon buttons grouped together
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Item Actions
            </h3>
            <div
              className="p-4 rounded-lg inline-flex gap-1"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <IconButton variant="text" icon={<span>✏️</span>} />
              <IconButton variant="text" icon={<span>📋</span>} />
              <IconButton variant="text" icon={<span>🗑️</span>} />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              View Options
            </h3>
            <div
              className="p-4 rounded-lg inline-flex gap-1"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <IconButton variant="text" icon={<span>⊞</span>} />
              <IconButton variant="text" icon={<span>☰</span>} />
              <IconButton variant="text" icon={<span>⋮⋮</span>} />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Social Actions
            </h3>
            <div
              className="p-4 rounded-lg inline-flex gap-1"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <IconButton variant="outlined" icon={<span>❤️</span>} />
              <IconButton variant="outlined" icon={<span>💬</span>} />
              <IconButton variant="outlined" icon={<span>🔁</span>} />
              <IconButton variant="outlined" icon={<span>📤</span>} />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Toggle Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Interactive Toggle Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Icon buttons can toggle between states
          </p>
        </div>
        <div className="space-y-6">
          <div
            className="max-w-lg p-6 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <h3
              className="text-lg font-semibold mb-4"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Article
            </h3>
            <div
              className="p-4 rounded-lg mb-4"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-surface))',
                color: 'oklch(var(--md-sys-color-on-surface))'
              }}
            >
              <p className="font-medium mb-2">Understanding Icon Buttons</p>
              <p className="text-sm opacity-70">
                Icon buttons are a key component of modern UI design, providing quick access
                to common actions without taking up much space.
              </p>
            </div>
            <div className="flex gap-4 justify-between items-center">
              <div className="flex gap-2">
                <IconButton
                  variant={favorited ? 'filled' : 'outlined'}
                  icon={<span>❤️</span>}
                  onClick={() => setFavorited(!favorited)}
                />
                <IconButton
                  variant={bookmarked ? 'filled' : 'outlined'}
                  icon={<span>📌</span>}
                  onClick={() => setBookmarked(!bookmarked)}
                />
                <IconButton variant="outlined" icon={<span>📤</span>} />
              </div>
              <div className="flex gap-4">
                <div
                  className="text-sm"
                  style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
                >
                  <span className="opacity-60">Favorited:</span>{' '}
                  <span className="font-medium">{favorited ? 'Yes' : 'No'}</span>
                </div>
                <div
                  className="text-sm"
                  style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
                >
                  <span className="opacity-60">Bookmarked:</span>{' '}
                  <span className="font-medium">{bookmarked ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="max-w-lg p-6 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <h3
              className="text-lg font-semibold mb-4"
              style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
            >
              Quick Settings
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p
                    className="font-medium"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    Notifications
                  </p>
                  <p
                    className="text-sm opacity-60"
                    style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                  >
                    {notifications ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
                <IconButton
                  variant={notifications ? 'filled' : 'outlined'}
                  icon={<span>🔔</span>}
                  onClick={() => setNotifications(!notifications)}
                />
              </div>
              <div
                className="border-t pt-4"
                style={{ borderColor: 'oklch(var(--md-sys-color-outline) / 0.2)' }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p
                      className="font-medium"
                      style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                    >
                      Volume
                    </p>
                    <p
                      className="text-sm opacity-60"
                      style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                    >
                      {volume ? 'On' : 'Muted'}
                    </p>
                  </div>
                  <IconButton
                    variant={volume ? 'filled' : 'outlined'}
                    icon={<span>{volume ? '🔊' : '🔇'}</span>}
                    onClick={() => setVolume(!volume)}
                  />
                </div>
              </div>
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
            Typical scenarios for icon button usage
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Navigation & Search
            </h3>
            <div className="flex flex-wrap gap-3">
              <IconButton icon={<span>←</span>} />
              <IconButton icon={<span>→</span>} />
              <IconButton icon={<span>🏠</span>} />
              <IconButton icon={<span>🔍</span>} />
              <IconButton icon={<span>☰</span>} />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Content Actions
            </h3>
            <div className="flex flex-wrap gap-3">
              <IconButton icon={<span>✏️</span>} />
              <IconButton icon={<span>🗑️</span>} />
              <IconButton icon={<span>📋</span>} />
              <IconButton icon={<span>📤</span>} />
              <IconButton icon={<span>⬇️</span>} />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Settings & Controls
            </h3>
            <div className="flex flex-wrap gap-3">
              <IconButton icon={<span>⚙️</span>} />
              <IconButton icon={<span>↻</span>} />
              <IconButton icon={<span>✓</span>} />
              <IconButton icon={<span>✕</span>} />
              <IconButton icon={<span>⋮</span>} />
            </div>
          </div>
        </div>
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
            Best Practices
          </h2>
        </div>
        <div
          className="p-6 rounded-lg space-y-4"
          style={{
            backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
            color: 'oklch(var(--md-sys-color-on-secondary-container))'
          }}
        >
          <div className="space-y-2">
            <p className="font-medium">✓ Use clear, recognizable icons</p>
            <p className="text-sm opacity-70">Icons should be immediately understandable</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">✓ Provide adequate touch targets</p>
            <p className="text-sm opacity-70">Ensure buttons are large enough to tap easily (minimum 48x48px)</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">✓ Use tooltips for clarity</p>
            <p className="text-sm opacity-70">Add tooltips to help users understand icon meanings</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">✓ Group related actions</p>
            <p className="text-sm opacity-70">Keep related icon buttons together in toolbars or action groups</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">✓ Use appropriate variants</p>
            <p className="text-sm opacity-70">Filled for primary actions, outlined or text for secondary actions</p>
          </div>
        </div>
      </section>
    </div>
  )
}
