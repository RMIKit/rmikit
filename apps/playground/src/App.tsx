import { useState } from 'react'
import { Button } from '@react-material/core'
import { ThemeCustomizer } from './components/ThemeCustomizer'
import { useTheme } from './contexts/ThemeContext'

function App() {
  const { isDarkMode, setDarkMode } = useTheme()
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false)

  return (
    <>
      <ThemeCustomizer isOpen={isCustomizerOpen} setIsOpen={setIsCustomizerOpen} />
      <div className="min-h-screen p-8">
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => setDarkMode(!isDarkMode)}
            className="flex items-center gap-2 px-4 py-2 rounded-full font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-secondary-container))',
              color: 'oklch(var(--md-sys-color-on-secondary-container))'
            }}
          >
            {isDarkMode ? '🌙' : '☀️'} {isDarkMode ? 'Dark' : 'Light'}
          </button>
          <button
            onClick={() => setIsCustomizerOpen(!isCustomizerOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-full font-medium cursor-pointer transition-all"
            style={{
              backgroundColor: 'oklch(var(--md-sys-color-primary-container))',
              color: 'oklch(var(--md-sys-color-on-primary-container))'
            }}
            title="Theme Customizer"
          >
            🎨 Theme
          </button>
        </div>
        <h1 className="text-5xl font-bold mb-2" style={{ fontFamily: 'var(--md-sys-typescale-font-family-accent)' }}>
          React Material 3 Component Library
        </h1>
        <p className="text-xl opacity-80">
          Material Design 3 components built with React, TypeScript, and Tailwind CSS
        </p>
      </header>

      <main className="space-y-16">
        {/* Button Component */}
        <section className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--md-sys-typescale-font-family-accent)' }}>
              Button
            </h2>
            <p className="text-lg opacity-70 mb-6">
              Material Design 3 buttons with multiple variants and sizes
            </p>
          </div>

          {/* Variants - Primary */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold" style={{ fontFamily: 'var(--md-sys-typescale-font-family-accent)' }}>
              Primary Color Variants
            </h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="filled">Filled</Button>
              <Button variant="outlined">Outlined</Button>
              <Button variant="text">Text</Button>
              <Button variant="elevated">Elevated</Button>
              <Button variant="tonal">Tonal</Button>
            </div>
          </div>

          {/* Variants - Secondary */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Secondary Color Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="filled-secondary">Filled Secondary</Button>
              <Button variant="outlined-secondary">Outlined Secondary</Button>
              <Button variant="text-secondary">Text Secondary</Button>
            </div>
          </div>

          {/* Variants - Tertiary */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Tertiary Color Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="filled-tertiary">Filled Tertiary</Button>
              <Button variant="outlined-tertiary">Outlined Tertiary</Button>
              <Button variant="text-tertiary">Text Tertiary</Button>
              <Button variant="tonal-tertiary">Tonal Tertiary</Button>
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
            </div>
          </div>

          {/* With Icons */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">With Icons</h3>
            <div className="flex flex-wrap gap-4">
              <Button startIcon={<span>👈</span>}>Start Icon</Button>
              <Button endIcon={<span>👉</span>}>End Icon</Button>
              <Button startIcon={<span>📧</span>} endIcon={<span>➡️</span>}>
                Both Icons
              </Button>
            </div>
          </div>

          {/* States */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">States</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
            </div>
          </div>

          {/* Full Width */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Full Width</h3>
            <Button fullWidth>Full Width Button</Button>
          </div>

          {/* Interactive Examples */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Interactive Examples</h3>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => alert('Filled clicked!')}>Click Me (Filled)</Button>
              <Button variant="outlined" onClick={() => alert('Outlined clicked!')}>
                Click Me (Outlined)
              </Button>
              <Button variant="tonal" onClick={() => alert('Tonal clicked!')}>
                Click Me (Tonal)
              </Button>
            </div>
          </div>

          {/* All Variant Combinations */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">All Combinations</h3>
            <div className="grid grid-cols-1 gap-8">
              {(
                ['filled', 'outlined', 'text', 'elevated', 'tonal'] as const
              ).map((variant) => (
                <div key={variant} className="space-y-4">
                  <h4 className="text-lg font-medium capitalize">{variant}</h4>
                  <div className="flex flex-wrap gap-4">
                    <Button variant={variant} size="small">
                      Small {variant}
                    </Button>
                    <Button variant={variant} size="medium">
                      Medium {variant}
                    </Button>
                    <Button variant={variant} size="large">
                      Large {variant}
                    </Button>
                    <Button variant={variant} disabled>
                      Disabled
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-16 pt-8 border-t border-[var(--md-sys-color-outline-variant)] opacity-70">
        <p>Built with React 19.2.0, TypeScript 5.7.2, Tailwind CSS 4.1.14, and CVA 0.7.1</p>
        <p className="mt-2">Material Design 3 with OKLCH Color Space</p>
      </footer>
      </div>
    </>
  )
}

export default App
