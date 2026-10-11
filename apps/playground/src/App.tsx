import { useState } from 'react'
import { ThemeCustomizer } from './components/ThemeCustomizer'
import { ComponentNavigation } from './components/ComponentNavigation'
import { ButtonShowcase } from './pages/ButtonShowcase'
import { TextFieldShowcase } from './pages/TextFieldShowcase'
import { SelectShowcase } from './pages/SelectShowcase'
import { CardShowcase } from './pages/CardShowcase'
import { ChipShowcase } from './pages/ChipShowcase'
import { CheckboxShowcase } from './pages/CheckboxShowcase'
import { RadioShowcase } from './pages/RadioShowcase'
import { SwitchShowcase } from './pages/SwitchShowcase'
import { SliderShowcase } from './pages/SliderShowcase'
import { FABShowcase } from './pages/FABShowcase'
import { IconButtonShowcase } from './pages/IconButtonShowcase'
import { useTheme } from './contexts/ThemeContext'

function App() {
  const { isDarkMode, setDarkMode } = useTheme()
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false)
  const [selectedComponent, setSelectedComponent] = useState('button')

  const renderComponent = () => {
    switch (selectedComponent) {
      case 'button':
        return <ButtonShowcase />
      case 'textfield':
        return <TextFieldShowcase />
      case 'select':
        return <SelectShowcase />
      case 'card':
        return <CardShowcase />
      case 'chip':
        return <ChipShowcase />
      case 'checkbox':
        return <CheckboxShowcase />
      case 'radio':
        return <RadioShowcase />
      case 'switch':
        return <SwitchShowcase />
      case 'slider':
        return <SliderShowcase />
      case 'fab':
        return <FABShowcase />
      case 'icon-button':
        return <IconButtonShowcase />
      default:
        return <ButtonShowcase />
    }
  }

  return (
    <>
      <ThemeCustomizer isOpen={isCustomizerOpen} setIsOpen={setIsCustomizerOpen} />
      <ComponentNavigation
        selectedComponent={selectedComponent}
        onSelectComponent={setSelectedComponent}
      />

      <div className="ml-64">
        {/* Top Header Bar */}
        <header
          className="sticky top-0 z-10 border-b-2 px-8 py-4"
          style={{
            backgroundColor: 'oklch(var(--md-sys-color-surface))',
            borderColor: 'oklch(var(--md-sys-color-outline-variant))'
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1
                className="text-2xl font-bold"
                style={{
                  fontFamily: 'var(--md-sys-typescale-font-family-accent)',
                  color: 'oklch(var(--md-sys-color-on-surface))'
                }}
              >
                React Material 3
              </h1>
              <p
                className="text-sm opacity-70"
                style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
              >
                Component Library
              </p>
            </div>

            <div className="flex items-center gap-3">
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
                🎨 Customize
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-8">{renderComponent()}</main>

        {/* Footer */}
        <footer
          className="mt-16 px-8 py-6 border-t-2"
          style={{
            borderColor: 'oklch(var(--md-sys-color-outline-variant))',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          <div className="opacity-60">
            <p className="text-sm">
              Built with React 19.2.0, TypeScript 5.7.2, Tailwind CSS 4.1.14, and CVA 0.7.1
            </p>
            <p className="text-sm mt-1">Material Design 3 with OKLCH Color Space</p>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
