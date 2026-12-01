import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { ThemeCustomizer } from './components/ThemeCustomizer'
import { ComponentNavigation } from './components/ComponentNavigation'
import { FooterLinks, HeaderLinks, Logo, TrailerHero } from './components/ProjectLinks'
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
import { DocsPage } from './pages/DocsPage'
import { isDocId } from './pages/docs'
import { useTheme } from './contexts/ThemeContext'

// Section of documentation/components.md that documents each showcase
const apiAnchors: Record<string, { anchor: string; name: string }> = {
  button: { anchor: 'button', name: 'Button' },
  textfield: { anchor: 'textfield', name: 'TextField' },
  select: { anchor: 'select', name: 'Select' },
  card: { anchor: 'card', name: 'Card' },
  chip: { anchor: 'chip', name: 'Chip' },
  checkbox: { anchor: 'checkbox', name: 'Checkbox' },
  radio: { anchor: 'radio', name: 'Radio' },
  switch: { anchor: 'switch', name: 'Switch' },
  slider: { anchor: 'slider', name: 'Slider' },
  fab: { anchor: 'fab-floating-action-button', name: 'FAB' },
  'icon-button': { anchor: 'iconbutton', name: 'IconButton' }
}


// Current page lives in the URL hash (#docs-theming, #button, #docs-components/chip)
// so pages can be linked and survive a reload.
function readHash(): { page: string; anchor?: string } {
  const [page, anchor] = window.location.hash.slice(1).split('/')
  return page && (isDocId(page) || page in apiAnchors) ? { page, anchor } : { page: 'docs-start' }
}

function App() {
  const { isDarkMode, setDarkMode } = useTheme()
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false)
  const [{ page: selectedComponent, anchor }, setRoute] = useState(readHash)

  useEffect(() => {
    const onHashChange = () => setRoute(readHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (page: string, anchor?: string) => {
    window.location.hash = anchor ? `${page}/${anchor}` : page
  }
  const setSelectedComponent = (page: string) => navigate(page)

  const renderComponent = () => {
    if (isDocId(selectedComponent)) {
      return (
        <>
          {selectedComponent === 'docs-start' && <TrailerHero />}
          <DocsPage doc={selectedComponent} anchor={anchor} onNavigate={navigate} />
        </>
      )
    }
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
            <div className="flex items-center gap-3">
              <Logo />
              <div>
              <h1
                className="text-2xl font-bold"
                style={{
                  fontFamily: 'var(--md-sys-typescale-font-family-accent)',
                  color: 'oklch(var(--md-sys-color-on-surface))'
                }}
              >
                RMIKit
              </h1>
              <p
                className="text-sm opacity-70"
                style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
              >
                Component Library
              </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <HeaderLinks />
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
        <main className="p-8">
          {apiAnchors[selectedComponent] && (
            <button
              onClick={() => navigate('docs-components', apiAnchors[selectedComponent].anchor)}
              className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium cursor-pointer"
              style={{
                backgroundColor: 'oklch(var(--md-sys-color-surface-container-high))',
                color: 'oklch(var(--md-sys-color-on-surface))'
              }}
            >
              <BookOpen size={16} aria-hidden="true" />
              {apiAnchors[selectedComponent].name} API reference
            </button>
          )}
          {renderComponent()}
        </main>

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
              RMIKit · MIT License · Built with React 19, TypeScript and Tailwind CSS v4
            </p>
            <p className="text-sm mt-1">Implements Material Design 3 guidelines · Not affiliated with Google</p>
          </div>
          <div>
            <FooterLinks />
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
