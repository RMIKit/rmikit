import { useState } from 'react'
import { Chip } from '@react-material/core'

export function ChipShowcase() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['react'])

  const handleFilterClick = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    )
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
          Chip
        </h1>
        <p
          className="text-lg opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Chips help people enter information, make selections, filter content, or trigger actions.
          They are compact elements that represent an input, attribute, or action.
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
          <Chip label="Filled Chip" variant="filled" />
          <Chip label="Outlined Chip" variant="outlined" />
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
          <Chip label="Small Chip" size="small" />
          <Chip label="Medium Chip" size="medium" />
          <Chip label="Large Chip" size="large" />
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
            Chips can include icons to provide additional context
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Chip label="Home" icon={<span>🏠</span>} />
          <Chip label="Favorite" icon={<span>⭐</span>} variant="outlined" />
          <Chip label="Settings" icon={<span>⚙️</span>} />
          <Chip label="Profile" icon={<span>👤</span>} variant="outlined" />
        </div>
      </section>

      {/* Deletable Chips */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Deletable Chips
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Chips with delete functionality
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Chip
            label="Deletable"
            onDelete={() => alert('Delete clicked!')}
          />
          <Chip
            label="With Icon"
            icon={<span>📧</span>}
            onDelete={() => alert('Email chip deleted!')}
            variant="outlined"
          />
          <Chip
            label="Remove Tag"
            onDelete={() => alert('Tag removed!')}
          />
        </div>
      </section>

      {/* Selected State */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Selected State
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Chips can be toggled to show selection state
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Chip label="Not Selected" selected={false} />
          <Chip label="Selected" selected={true} />
          <Chip label="Selected Outlined" selected={true} variant="outlined" />
          <Chip label="Selected with Icon" selected={true} icon={<span>✓</span>} />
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
            Disabled chips cannot be interacted with
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Chip label="Disabled" disabled />
          <Chip label="Disabled Outlined" disabled variant="outlined" />
          <Chip label="Disabled with Icon" disabled icon={<span>🔒</span>} />
          <Chip
            label="Disabled Deletable"
            disabled
            onDelete={() => alert('Should not fire')}
          />
        </div>
      </section>

      {/* Interactive Filter Example */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Interactive Filter Example
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Click chips to toggle filter selection
          </p>
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            {['react', 'vue', 'angular', 'svelte', 'solid'].map((filter) => (
              <Chip
                key={filter}
                label={filter.charAt(0).toUpperCase() + filter.slice(1)}
                selected={selectedFilters.includes(filter)}
                onClick={() => handleFilterClick(filter)}
                style={{ cursor: 'pointer' }}
              />
            ))}
          </div>
          <div
            className="p-4 rounded-lg"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            <p className="font-medium mb-2">Selected Filters:</p>
            <p className="opacity-70">
              {selectedFilters.length > 0
                ? selectedFilters.join(', ')
                : 'No filters selected'}
            </p>
          </div>
        </div>
      </section>

      {/* Combination Examples */}
      <section className="space-y-4">
        <div>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{
              fontFamily: 'var(--md-sys-typescale-font-family-accent)',
              color: 'oklch(var(--md-sys-color-on-surface))'
            }}
          >
            Combination Examples
          </h2>
          <p
            className="opacity-60"
            style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
          >
            Various combinations of chip features
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Tags with Delete
            </h3>
            <div className="flex flex-wrap gap-3">
              <Chip
                label="JavaScript"
                icon={<span>📜</span>}
                onDelete={() => alert('JavaScript tag removed')}
                size="small"
              />
              <Chip
                label="TypeScript"
                icon={<span>📘</span>}
                onDelete={() => alert('TypeScript tag removed')}
                size="small"
              />
              <Chip
                label="CSS"
                icon={<span>🎨</span>}
                onDelete={() => alert('CSS tag removed')}
                size="small"
              />
            </div>
          </div>

          <div>
            <h3
              className="text-lg font-medium mb-3 opacity-80"
              style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
            >
              Status Indicators
            </h3>
            <div className="flex flex-wrap gap-3">
              <Chip label="Active" icon={<span>🟢</span>} variant="outlined" />
              <Chip label="Pending" icon={<span>🟡</span>} variant="outlined" />
              <Chip label="Inactive" icon={<span>🔴</span>} variant="outlined" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
