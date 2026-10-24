import { useState } from 'react'
import { FAB } from '@react-material/core'

export function FABShowcase() {
  const [clicks, setClicks] = useState(0)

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
          Floating Action Button (FAB)
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Floating action buttons represent the primary action in an application. They appear
          in front of all screen content and are typically circular with an icon at the center.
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
            Primary, secondary, and tertiary color schemes
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <FAB variant="primary" icon={<span>➕</span>} />
          <FAB variant="secondary" icon={<span>✏️</span>} />
          <FAB variant="tertiary" icon={<span>❤️</span>} />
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
          <FAB size="small" icon={<span>➕</span>} />
          <FAB size="medium" icon={<span>➕</span>} />
          <FAB size="large" icon={<span>➕</span>} />
        </div>
      </section>

      {/* Regular vs Extended FAB */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Regular vs Extended FAB
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Extended FABs include a text label for additional context
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Regular FAB
            </h3>
            <div className="flex flex-wrap gap-4">
              <FAB icon={<span>➕</span>} />
              <FAB variant="secondary" icon={<span>✏️</span>} />
              <FAB variant="tertiary" icon={<span>🔍</span>} />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Extended FAB
            </h3>
            <div className="flex flex-wrap gap-4">
              <FAB icon={<span>➕</span>} label="Create" />
              <FAB variant="secondary" icon={<span>✏️</span>} label="Edit" />
              <FAB variant="tertiary" icon={<span>🔍</span>} label="Search" />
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
            FABs can use different icons to represent various actions
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <FAB icon={<span>➕</span>} label="Add" />
          <FAB icon={<span>✏️</span>} label="Edit" />
          <FAB icon={<span>❤️</span>} label="Favorite" />
          <FAB icon={<span>🔍</span>} label="Search" />
          <FAB icon={<span>⚙️</span>} label="Settings" />
          <FAB icon={<span>📧</span>} label="Email" />
          <FAB icon={<span>📁</span>} label="Folder" />
          <FAB icon={<span>🔔</span>} label="Notify" />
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
            Disabled FABs cannot be interacted with
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <FAB icon={<span>➕</span>} disabled />
          <FAB icon={<span>✏️</span>} label="Edit" disabled />
          <FAB variant="secondary" icon={<span>❤️</span>} disabled />
          <FAB variant="tertiary" icon={<span>🔍</span>} label="Search" disabled />
        </div>
      </section>

      {/* Positioned Examples */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Positioned Examples
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            FABs shown in different contextual positions
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Bottom Right (Most Common)
            </h3>
            <div
              className="relative h-64 rounded-lg overflow-hidden"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <div className="p-6">
                <p
                  className="font-medium mb-2"
                  style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                >
                  Content Area
                </p>
                <p
                  className="text-sm opacity-60"
                  style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                >
                  The FAB is positioned in the bottom right corner, the most common placement.
                </p>
              </div>
              <div className="absolute bottom-4 right-4">
                <FAB icon={<span>➕</span>} />
              </div>
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Bottom Center
            </h3>
            <div
              className="relative h-64 rounded-lg overflow-hidden"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                color: 'oklch(var(--md-sys-color-on-secondary-container))'
              }}
            >
              <div className="p-6">
                <p
                  className="font-medium mb-2"
                  style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                >
                  Content Area
                </p>
                <p
                  className="text-sm opacity-60"
                  style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
                >
                  FAB centered at the bottom, useful for mobile layouts.
                </p>
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <FAB variant="secondary" icon={<span>✏️</span>} label="Compose" extended />
              </div>
            </div>
          </div>
        </div>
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
            Click the FAB to increment the counter
          </p>
        </div>
        <div className="space-y-4">
          <div
            className="relative h-80 rounded-lg overflow-hidden"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <div className="p-6">
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: 'oklch(var(--md-sys-color-on-secondary-container))' }}
              >
                Task List
              </h3>
              <div className="space-y-3">
                {['Review design mockups', 'Update documentation', 'Fix navigation bug', 'Implement dark mode'].map((task, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg"
                    style={{
                      backgroundColor: 'oklch(var(--md-sys-color-surface))',
                      color: 'oklch(var(--md-sys-color-on-surface))'
                    }}
                  >
                    <p className="font-medium">{task}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute bottom-6 right-6">
              <FAB
                icon={<span>➕</span>}
                label="Add Task"
                onClick={() => setClicks(clicks + 1)}
              />
            </div>
          </div>
          <div
            className="p-6 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <p className="font-medium mb-2">FAB Clicks:</p>
            <p className="text-3xl font-bold" style={{ color: 'oklch(var(--md-sys-color-primary))' }}>
              {clicks}
            </p>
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
            Typical scenarios for FAB usage
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Content Creation
            </h3>
            <div className="flex flex-wrap gap-4">
              <FAB icon={<span>➕</span>} label="New Post" />
              <FAB icon={<span>✏️</span>} label="Write" />
              <FAB icon={<span>📧</span>} label="Compose" />
              <FAB icon={<span>📁</span>} label="Upload" />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Primary Actions
            </h3>
            <div className="flex flex-wrap gap-4">
              <FAB variant="secondary" icon={<span>🔍</span>} label="Search" />
              <FAB variant="secondary" icon={<span>❤️</span>} label="Like" />
              <FAB variant="secondary" icon={<span>📞</span>} label="Call" />
              <FAB variant="secondary" icon={<span>💬</span>} label="Chat" />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Navigation & Tools
            </h3>
            <div className="flex flex-wrap gap-4">
              <FAB variant="tertiary" icon={<span>⚙️</span>} label="Settings" />
              <FAB variant="tertiary" icon={<span>🏠</span>} label="Home" />
              <FAB variant="tertiary" icon={<span>↻</span>} label="Refresh" />
              <FAB variant="tertiary" icon={<span>📌</span>} label="Pin" />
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
            <p className="font-medium">✓ Use for the primary action on a screen</p>
            <p className="text-sm opacity-70">FABs should represent the most important action</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">✓ Limit to one FAB per screen</p>
            <p className="text-sm opacity-70">Multiple FABs can confuse users about the primary action</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">✓ Use extended FABs when labels add clarity</p>
            <p className="text-sm opacity-70">Labels help users understand the action, especially for new users</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">✓ Position consistently</p>
            <p className="text-sm opacity-70">Place FABs in predictable locations across your app</p>
          </div>
        </div>
      </section>
    </div>
  )
}
