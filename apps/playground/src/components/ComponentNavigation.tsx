import {
  MousePointerClick,
  FileText,
  ChevronDown,
  RectangleVertical,
  Tag,
  CheckSquare,
  Circle,
  ToggleLeft,
  SlidersHorizontal,
  Plus,
  SquareDot
} from 'lucide-react'

interface ComponentNavigationProps {
  selectedComponent: string
  onSelectComponent: (component: string) => void
}

const components = [
  { id: 'button', label: 'Button', icon: MousePointerClick },
  { id: 'textfield', label: 'Text Field', icon: FileText },
  { id: 'select', label: 'Select', icon: ChevronDown },
  { id: 'card', label: 'Card', icon: RectangleVertical },
  { id: 'chip', label: 'Chip', icon: Tag },
  { id: 'checkbox', label: 'Checkbox', icon: CheckSquare },
  { id: 'radio', label: 'Radio', icon: Circle },
  { id: 'switch', label: 'Switch', icon: ToggleLeft },
  { id: 'slider', label: 'Slider', icon: SlidersHorizontal },
  { id: 'fab', label: 'FAB', icon: Plus },
  { id: 'icon-button', label: 'Icon Button', icon: SquareDot }
]

export function ComponentNavigation({
  selectedComponent,
  onSelectComponent
}: ComponentNavigationProps) {
  return (
    <nav
      className="fixed left-0 top-0 h-full w-64 overflow-y-auto border-r-2 p-6"
      style={{
        backgroundColor: 'oklch(var(--md-sys-color-surface))',
        borderColor: 'oklch(var(--md-sys-color-outline-variant))'
      }}
    >
      <div className="mb-8">
        <h2
          className="text-xl font-bold mb-2"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Components
        </h2>
        <p
          className="text-sm opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Select a component to view
        </p>
      </div>

      <ul className="space-y-2">
        {components.map((component) => {
          const IconComponent = component.icon
          return (
            <li key={component.id}>
              <button
                onClick={() => onSelectComponent(component.id)}
                className="w-full text-left px-4 py-3 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-3"
                style={{
                  backgroundColor:
                    selectedComponent === component.id
                      ? 'oklch(var(--md-sys-color-secondary-container))'
                      : 'transparent',
                  color:
                    selectedComponent === component.id
                      ? 'oklch(var(--md-sys-color-on-secondary-container))'
                      : 'oklch(var(--md-sys-color-on-surface))'
                }}
              >
                <IconComponent size={20} />
                <span>{component.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
