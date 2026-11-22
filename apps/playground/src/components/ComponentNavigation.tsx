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
  SquareDot,
  Rocket,
  BookOpen,
  Palette,
  type LucideIcon
} from 'lucide-react'

interface ComponentNavigationProps {
  selectedComponent: string
  onSelectComponent: (component: string) => void
}

interface NavItem {
  id: string
  label: string
  icon: LucideIcon
}

const docs: NavItem[] = [
  { id: 'docs-start', label: 'Getting Started', icon: Rocket },
  { id: 'docs-components', label: 'Components API', icon: BookOpen },
  { id: 'docs-theming', label: 'Theming', icon: Palette }
]

const components: NavItem[] = [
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

function NavSection({
  title,
  items,
  selected,
  onSelect
}: {
  title: string
  items: NavItem[]
  selected: string
  onSelect: (id: string) => void
}) {
  return (
    <section className="mb-8">
      <h2
        className="text-xs font-semibold uppercase tracking-wider mb-3 px-4 opacity-60"
        style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
      >
        {title}
      </h2>
      <ul className="space-y-1">
        {items.map(({ id, label, icon: Icon }) => {
          const active = selected === id
          return (
            <li key={id}>
              <button
                onClick={() => onSelect(id)}
                aria-current={active ? 'page' : undefined}
                className="w-full text-left px-4 py-2.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-3"
                style={{
                  backgroundColor: active ? 'oklch(var(--md-sys-color-secondary-container))' : 'transparent',
                  color: active
                    ? 'oklch(var(--md-sys-color-on-secondary-container))'
                    : 'oklch(var(--md-sys-color-on-surface))'
                }}
              >
                <Icon size={20} aria-hidden="true" />
                <span>{label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function ComponentNavigation({ selectedComponent, onSelectComponent }: ComponentNavigationProps) {
  return (
    <nav
      className="fixed left-0 top-0 h-full w-64 overflow-y-auto border-r-2 p-4 pt-6"
      style={{
        backgroundColor: 'oklch(var(--md-sys-color-surface))',
        borderColor: 'oklch(var(--md-sys-color-outline-variant))'
      }}
    >
      <NavSection title="Docs" items={docs} selected={selectedComponent} onSelect={onSelectComponent} />
      <NavSection
        title="Components"
        items={components}
        selected={selectedComponent}
        onSelect={onSelectComponent}
      />
    </nav>
  )
}
