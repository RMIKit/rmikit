import { useRef, type ChangeEvent } from 'react'
import { createPortal } from 'react-dom'
import { useTheme, type DesignTokens } from '../contexts/ThemeContext'

interface ThemeCustomizerProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export function ThemeCustomizer({ isOpen, setIsOpen }: ThemeCustomizerProps) {
  const {
    tokens,
    isDarkMode,
    setDarkMode,
    updateSeedColor,
    updateSurfaceColor,
    updateBorderRadiusBase,
    updateSpacingHorizontal,
    updateSpacingVertical,
    updateElevationBase,
    updateTypographyBaseFontFamily,
    updateTypographyAccentFontFamily,
    updateTypographyBaseFontSize,
    updateTypographyLineHeight,
    updateTypographyLetterSpacing,
    resetTokens,
    downloadConfig,
    downloadCSS,
    loadConfig
  } = useTheme()

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const config = JSON.parse(event.target?.result as string)
        loadConfig(config)
      } catch {
        alert('Invalid configuration file')
      }
    }
    reader.readAsText(file)
  }

  const seedColorEntries: Array<{
    key: keyof DesignTokens['seedColors']
    label: string
    description: string
  }> = [
    { key: 'primary', label: 'Primary', description: 'Main brand color' },
    { key: 'secondary', label: 'Secondary', description: 'Optional accent color' },
    { key: 'tertiary', label: 'Tertiary', description: 'Optional complementary color' }
  ]

  const fontOptions = [
    { value: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', label: 'System Default' },
    { value: 'Inter, sans-serif', label: 'Inter' },
    { value: 'Roboto, sans-serif', label: 'Roboto' },
    { value: 'Open Sans, sans-serif', label: 'Open Sans' },
    { value: 'Lato, sans-serif', label: 'Lato' },
    { value: 'Montserrat, sans-serif', label: 'Montserrat' },
    { value: 'Poppins, sans-serif', label: 'Poppins' },
    { value: 'Raleway, sans-serif', label: 'Raleway' },
    { value: 'Nunito, sans-serif', label: 'Nunito' },
    { value: 'Work Sans, sans-serif', label: 'Work Sans' },
    { value: 'Playfair Display, serif', label: 'Playfair Display' },
    { value: 'Merriweather, serif', label: 'Merriweather' },
    { value: 'JetBrains Mono, monospace', label: 'JetBrains Mono' },
    { value: 'Fira Code, monospace', label: 'Fira Code' }
  ]

  const sidebarContent = (
    <div
        className="fixed top-0 h-full w-96 transition-all duration-300 overflow-y-auto border-l-4 border-t-2 border-b-2"
        style={{
          backgroundColor: 'oklch(var(--md-sys-color-surface-container-low))',
          color: 'oklch(var(--md-sys-color-on-surface))',
          borderLeftColor: 'oklch(var(--md-sys-color-primary))',
          borderTopColor: 'oklch(var(--md-sys-color-primary))',
          borderBottomColor: 'oklch(var(--md-sys-color-primary))',
          zIndex: 2147483647,
          right: isOpen ? '0' : '-384px',
          boxShadow: '-8px 0 24px rgba(0, 0, 0, 0.15)'
        }}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Design Tokens</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors"
              style={{ backgroundColor: 'oklch(var(--md-sys-color-secondary-container))' }}
            >
              ✕
            </button>
          </div>

          {/* Dark Mode Toggle */}
          <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'oklch(var(--md-sys-color-surface-container-high))' }}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Theme Mode</h3>
                <p className="text-xs opacity-60">Preview in light or dark mode</p>
              </div>
              <button
                onClick={() => setDarkMode(!isDarkMode)}
                className="px-4 py-2 rounded-full font-medium cursor-pointer"
                style={{
                  backgroundColor: 'oklch(var(--md-sys-color-primary))',
                  color: 'oklch(var(--md-sys-color-on-primary))'
                }}
              >
                {isDarkMode ? '🌙 Dark' : '☀️ Light'}
              </button>
            </div>
          </div>

          {/* Seed Colors Section */}
          <section className="mb-8">
            <h3 className="text-lg font-semibold mb-4">🎨 Seed Colors</h3>
            <p className="text-sm opacity-70 mb-4">
              Material Design 3 auto-generates a complete color palette from your seed colors
            </p>

            <div className="space-y-4">
              {seedColorEntries.map(({ key, label, description }) => (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="block text-sm font-medium">{label}</label>
                      <p className="text-xs opacity-60">{description}</p>
                    </div>
                    {key !== 'primary' && tokens.seedColors[key] && (
                      <button
                        onClick={() => updateSeedColor(key, undefined)}
                        className="text-xs px-2 py-1 rounded cursor-pointer"
                        style={{ backgroundColor: 'oklch(var(--md-sys-color-error-container))' }}
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <input
                    type="color"
                    value={tokens.seedColors[key] || '#6750A4'}
                    onChange={(e) => updateSeedColor(key, e.target.value)}
                    disabled={key !== 'primary' && !tokens.seedColors[key]}
                    className="w-full h-12 rounded-lg cursor-pointer border-2"
                    style={{ borderColor: 'oklch(var(--md-sys-color-outline))' }}
                  />
                  {key !== 'primary' && !tokens.seedColors[key] && (
                    <button
                      onClick={() => updateSeedColor(key, '#6750A4')}
                      className="w-full py-2 px-4 rounded-full text-sm font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                        color: 'oklch(var(--md-sys-color-on-secondary-container))'
                      }}
                    >
                      + Add {label}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Surface Colors Section */}
          <section className="mb-8">
            <h3 className="text-lg font-semibold mb-4">🎨 Surface & Outline Colors</h3>
            <p className="text-sm opacity-70 mb-4">
              Customize colors for text field backgrounds and borders (optional overrides)
            </p>

            <div className="space-y-4">
              {/* Outline Color */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-sm font-medium">Outline Color</label>
                    <p className="text-xs opacity-60">Border color for outlined text fields</p>
                  </div>
                  {tokens.surfaceColors.outline && (
                    <button
                      onClick={() => updateSurfaceColor('outline', undefined)}
                      className="text-xs px-2 py-1 rounded cursor-pointer"
                      style={{ backgroundColor: 'oklch(var(--md-sys-color-error-container))' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                {tokens.surfaceColors.outline ? (
                  <input
                    type="color"
                    value={tokens.surfaceColors.outline}
                    onChange={(e) => updateSurfaceColor('outline', e.target.value)}
                    className="w-full h-12 rounded-lg cursor-pointer border-2"
                    style={{ borderColor: 'oklch(var(--md-sys-color-outline))' }}
                  />
                ) : (
                  <button
                    onClick={() => updateSurfaceColor('outline', '#79747E')}
                    className="w-full py-2 px-4 rounded-full text-sm font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                      color: 'oklch(var(--md-sys-color-on-secondary-container))'
                    }}
                  >
                    + Customize Outline Color
                  </button>
                )}
              </div>

              {/* Surface Variant Color */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-sm font-medium">Surface Variant</label>
                    <p className="text-xs opacity-60">Background for filled text fields</p>
                  </div>
                  {tokens.surfaceColors.surfaceVariant && (
                    <button
                      onClick={() => updateSurfaceColor('surfaceVariant', undefined)}
                      className="text-xs px-2 py-1 rounded cursor-pointer"
                      style={{ backgroundColor: 'oklch(var(--md-sys-color-error-container))' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                {tokens.surfaceColors.surfaceVariant ? (
                  <input
                    type="color"
                    value={tokens.surfaceColors.surfaceVariant}
                    onChange={(e) => updateSurfaceColor('surfaceVariant', e.target.value)}
                    className="w-full h-12 rounded-lg cursor-pointer border-2"
                    style={{ borderColor: 'oklch(var(--md-sys-color-outline))' }}
                  />
                ) : (
                  <button
                    onClick={() => updateSurfaceColor('surfaceVariant', '#E7E0EC')}
                    className="w-full py-2 px-4 rounded-full text-sm font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                      color: 'oklch(var(--md-sys-color-on-secondary-container))'
                    }}
                  >
                    + Customize Surface Variant
                  </button>
                )}
              </div>

              {/* On Surface Variant Color */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-sm font-medium">On Surface Variant</label>
                    <p className="text-xs opacity-60">Text color on surface variant</p>
                  </div>
                  {tokens.surfaceColors.onSurfaceVariant && (
                    <button
                      onClick={() => updateSurfaceColor('onSurfaceVariant', undefined)}
                      className="text-xs px-2 py-1 rounded cursor-pointer"
                      style={{ backgroundColor: 'oklch(var(--md-sys-color-error-container))' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                {tokens.surfaceColors.onSurfaceVariant ? (
                  <input
                    type="color"
                    value={tokens.surfaceColors.onSurfaceVariant}
                    onChange={(e) => updateSurfaceColor('onSurfaceVariant', e.target.value)}
                    className="w-full h-12 rounded-lg cursor-pointer border-2"
                    style={{ borderColor: 'oklch(var(--md-sys-color-outline))' }}
                  />
                ) : (
                  <button
                    onClick={() => updateSurfaceColor('onSurfaceVariant', '#49454F')}
                    className="w-full py-2 px-4 rounded-full text-sm font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                      color: 'oklch(var(--md-sys-color-on-secondary-container))'
                    }}
                  >
                    + Customize On Surface Variant
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Border Radius Section */}
          <section className="mb-8">
            <h3 className="text-lg font-semibold mb-4">📐 Border Radius</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Base (px)</label>
                <span className="text-xs opacity-60">Small={tokens.borderRadius.base * 2}px, Medium={tokens.borderRadius.base * 3}px, Large={tokens.borderRadius.base * 4}px</span>
              </div>
              <input
                type="range"
                value={tokens.borderRadius.base}
                onChange={(e) => updateBorderRadiusBase(parseInt(e.target.value))}
                min="0"
                max="16"
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs opacity-60">
                <span>0px</span>
                <span className="font-medium">{tokens.borderRadius.base}px</span>
                <span>16px</span>
              </div>
            </div>
          </section>

          {/* Spacing Section */}
          <section className="mb-8">
            <h3 className="text-lg font-semibold mb-4">📏 Spacing</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Horizontal Padding (px)</label>
                  <span className="text-xs opacity-60">Left/Right spacing</span>
                </div>
                <input
                  type="range"
                  value={tokens.spacing.horizontal}
                  onChange={(e) => updateSpacingHorizontal(parseInt(e.target.value))}
                  min="4"
                  max="32"
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-xs opacity-60">
                  <span>4px</span>
                  <span className="font-medium">{tokens.spacing.horizontal}px</span>
                  <span>32px</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Vertical Padding (px)</label>
                  <span className="text-xs opacity-60">Top/Bottom spacing</span>
                </div>
                <input
                  type="range"
                  value={tokens.spacing.vertical}
                  onChange={(e) => updateSpacingVertical(parseInt(e.target.value))}
                  min="2"
                  max="20"
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-xs opacity-60">
                  <span>2px</span>
                  <span className="font-medium">{tokens.spacing.vertical}px</span>
                  <span>20px</span>
                </div>
              </div>
            </div>
          </section>

          {/* Elevation Section */}
          <section className="mb-8">
            <h3 className="text-lg font-semibold mb-4">🌓 Elevation (Shadows)</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Base Level</label>
                <span className="text-xs opacity-60">Auto-generates Level 1-5</span>
              </div>
              <input
                type="range"
                value={tokens.elevation.base}
                onChange={(e) => updateElevationBase(parseInt(e.target.value))}
                min="0"
                max="8"
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs opacity-60">
                <span>0</span>
                <span className="font-medium">{tokens.elevation.base}</span>
                <span>8</span>
              </div>
              <p className="text-xs opacity-60">Controls shadow blur and spread intensity. More visible in light mode.</p>
            </div>
          </section>

          {/* Typography Section */}
          <section className="mb-8">
            <h3 className="text-lg font-semibold mb-4">🔤 Typography</h3>
            <div className="space-y-4">
              {/* Base Font Family */}
              <div className="space-y-2">
                <div>
                  <label className="text-sm font-medium">Base Font Family</label>
                  <p className="text-xs opacity-60">Primary font for body text</p>
                </div>
                <select
                  value={tokens.typography.baseFontFamily}
                  onChange={(e) => updateTypographyBaseFontFamily(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg cursor-pointer border-2"
                  style={{
                    backgroundColor: 'oklch(var(--md-sys-color-surface))',
                    borderColor: 'oklch(var(--md-sys-color-outline))',
                    color: 'oklch(var(--md-sys-color-on-surface))'
                  }}
                >
                  {fontOptions.map((font) => (
                    <option key={font.value} value={font.value}>
                      {font.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Accent Font Family */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium">Accent Font Family</label>
                    <p className="text-xs opacity-60">For headings & emphasis</p>
                  </div>
                  {tokens.typography.accentFontFamily && (
                    <button
                      onClick={() => updateTypographyAccentFontFamily(undefined)}
                      className="text-xs px-2 py-1 rounded cursor-pointer"
                      style={{ backgroundColor: 'oklch(var(--md-sys-color-error-container))' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                {tokens.typography.accentFontFamily ? (
                  <select
                    value={tokens.typography.accentFontFamily}
                    onChange={(e) => updateTypographyAccentFontFamily(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg cursor-pointer border-2"
                    style={{
                      backgroundColor: 'oklch(var(--md-sys-color-surface))',
                      borderColor: 'oklch(var(--md-sys-color-outline))',
                      color: 'oklch(var(--md-sys-color-on-surface))'
                    }}
                  >
                    {fontOptions.map((font) => (
                      <option key={font.value} value={font.value}>
                        {font.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <button
                    onClick={() => updateTypographyAccentFontFamily('Playfair Display, serif')}
                    className="w-full py-2 px-4 rounded-full text-sm font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                      color: 'oklch(var(--md-sys-color-on-secondary-container))'
                    }}
                  >
                    + Add Accent Font
                  </button>
                )}
              </div>

              {/* Base Font Size */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Base Font Size</label>
                  <span className="text-xs opacity-60">{tokens.typography.baseFontSize}px</span>
                </div>
                <input
                  type="range"
                  value={tokens.typography.baseFontSize}
                  onChange={(e) => updateTypographyBaseFontSize(parseInt(e.target.value))}
                  min="12"
                  max="20"
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-xs opacity-60">
                  <span>12px</span>
                  <span>20px</span>
                </div>
              </div>

              {/* Line Height */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Line Height</label>
                  <span className="text-xs opacity-60">{tokens.typography.lineHeight.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  value={tokens.typography.lineHeight}
                  onChange={(e) => updateTypographyLineHeight(parseFloat(e.target.value))}
                  min="1"
                  max="2"
                  step="0.05"
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-xs opacity-60">
                  <span>1.0</span>
                  <span>2.0</span>
                </div>
              </div>

              {/* Letter Spacing */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Letter Spacing</label>
                  <span className="text-xs opacity-60">{tokens.typography.letterSpacing}px</span>
                </div>
                <input
                  type="range"
                  value={tokens.typography.letterSpacing}
                  onChange={(e) => updateTypographyLetterSpacing(parseFloat(e.target.value))}
                  min="-1"
                  max="2"
                  step="0.1"
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-xs opacity-60">
                  <span>-1px</span>
                  <span>2px</span>
                </div>
              </div>
            </div>
          </section>

          {/* Export Section */}
          <section className="mb-6">
            <h3 className="text-lg font-semibold mb-4">💾 Export</h3>
            <div className="space-y-2">
              <button
                onClick={downloadCSS}
                className="w-full py-3 px-4 rounded-full font-medium transition-all cursor-pointer border-2"
                style={{
                  backgroundColor: 'oklch(var(--md-sys-color-primary))',
                  color: 'oklch(var(--md-sys-color-on-primary))',
                  borderColor: 'oklch(var(--md-sys-color-primary))'
                }}
              >
                📥 Download CSS
              </button>
              <button
                onClick={downloadConfig}
                className="w-full py-3 px-4 rounded-full font-medium transition-all cursor-pointer border-2"
                style={{
                  backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
                  color: 'oklch(var(--md-sys-color-on-secondary-container))',
                  borderColor: 'oklch(var(--md-sys-color-outline))'
                }}
              >
                📥 Download JSON
              </button>
            </div>
          </section>

          {/* Import/Reset Section */}
          <div className="space-y-3 pt-6 border-t" style={{ borderColor: 'oklch(var(--md-sys-color-outline))' }}>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-3 px-4 rounded-full font-medium transition-all cursor-pointer border-2"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-tertiary-container))',
                color: 'oklch(var(--md-sys-color-on-tertiary-container))',
                borderColor: 'oklch(var(--md-sys-color-outline))'
              }}
            >
              📤 Load Config
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
            />

            <button
              onClick={resetTokens}
              className="w-full py-3 px-4 rounded-full font-medium border-2 hover:shadow-md transition-all cursor-pointer"
              style={{
                borderColor: 'oklch(var(--md-sys-color-outline))',
                color: 'oklch(var(--md-sys-color-on-surface))'
              }}
            >
              🔄 Reset to Default
            </button>
          </div>
        </div>
      </div>
  )

  return createPortal(sidebarContent, document.body)
}
