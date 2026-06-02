# ReactMaterial

> Modern Material Design 3 React component library built with React 19, Tailwind CSS v4, and TypeScript

[![NPM Version](https://img.shields.io/npm/v/@react-material/core?style=flat-square)](https://www.npmjs.com/package/@react-material/core)
[![License](https://img.shields.io/npm/l/@react-material/core?style=flat-square)](./LICENSE)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/@react-material/core?style=flat-square)](https://bundlephobia.com/package/@react-material/core)
[![Downloads](https://img.shields.io/npm/dm/@react-material/core?style=flat-square)](https://www.npmjs.com/package/@react-material/core)

## Overview

**ReactMaterial** is a comprehensive React component library that brings authentic Material Design 3 (Material You) to your applications. Built from the ground up with modern web technologies, it addresses the limitations of existing solutions while providing exceptional developer experience.

### Why ReactMaterial?

- 🎨 **Material Design 3 First** - Full Material You specification with dynamic theming
- ⚡ **Performance Optimized** - Zero-runtime CSS, optimal tree-shaking, < 5kb per component
- ♿ **Accessibility Built-in** - WCAG 2.1 AA compliance in every component
- 🎯 **TypeScript Native** - Full type safety with excellent IntelliSense
- 🎭 **Tailwind v4 Powered** - Modern utility-first styling with CSS variables
- 🚀 **React 19 Ready** - Latest React features with React 18 compatibility

## Quick Start

```bash
# Install with npm
npm install @react-material/core

# Install with yarn
yarn add @react-material/core

# Install with pnpm
pnpm add @react-material/core
```

### Basic Usage

```tsx
import { Button, TextField, ThemeProvider } from '@react-material/core'
import '@react-material/core/styles'

function App() {
  return (
    <ThemeProvider>
      <div className="p-4">
        <TextField label="Email" type="email" required />
        <Button variant="filled" color="primary">
          Submit
        </Button>
      </div>
    </ThemeProvider>
  )
}
```

### Custom Theme

```tsx
import { createTheme, ThemeProvider } from '@react-material/core/theme'

const theme = createTheme({
  colors: {
    primary: '#6750A4',
    secondary: '#625B71',
    tertiary: '#7D5260'
  }
})

function App() {
  return <ThemeProvider theme={theme}>{/* Your app */}</ThemeProvider>
}
```

## Features

### 🎨 Complete Material Design 3 Implementation

- Full Material You color system with OKLCH color space
- Typography scale with 13 type variants
- Elevation system with surface tints
- Shape customization system
- Motion and animation tokens
- Material Theme Builder compatibility

### ⚡ Performance Excellence

- **Individual component imports** - Import only what you need
- **Zero runtime dependencies** - Only React as peer dependency
- **Optimal tree-shaking** - ESM-first architecture
- **Bundle size targets:**
  - Individual component: < 5kb gzipped
  - Core bundle (5 components): < 25kb gzipped
  - Full library: < 100kb gzipped

### ♿ Accessibility First

- WCAG 2.1 AA compliance mandatory
- Full keyboard navigation support
- Screen reader optimized
- Automated color contrast validation
- Focus management and ARIA patterns
- Tested with axe-core and Playwright

### 🎯 Developer Experience

- TypeScript-first with 100% type coverage
- Excellent IntelliSense and autocomplete
- Comprehensive documentation with interactive examples
- CLI tool for quick setup and theme management
- Component playground for rapid prototyping
- Storybook integration (optional)

## Documentation

Comprehensive documentation is available in the `docs/` folder:

### 📚 Core Documentation

1. **[Project Overview](./docs/01_project-overview.md)**
   - Vision and goals
   - Key differentiators
   - Core principles
   - Success metrics

2. **[Technical Architecture](./docs/02_technical-architecture.md)**
   - Technology stack
   - Monorepo structure
   - Build configuration
   - Tree-shaking strategy

3. **[Design System](./docs/03_design-system.md)**
   - Material Design 3 integration
   - Color system (OKLCH)
   - Typography scale
   - Elevation and shadows
   - Shape system
   - Motion tokens
   - Theme configuration

4. **[Component Library](./docs/04_component-library.md)**
   - Component catalog (30+ components)
   - API specifications
   - Usage examples
   - Implementation standards

5. **[Accessibility](./docs/05_accessibility.md)**
   - WCAG compliance
   - Keyboard navigation
   - Screen reader support
   - Color contrast
   - Testing strategies

### 🛠️ Development Guides

6. **[Testing Strategy](./docs/06_testing-strategy.md)**
   - Testing philosophy
   - Unit and component testing
   - E2E and visual regression
   - Accessibility testing
   - Performance testing

7. **[Development Workflow](./docs/07_development-workflow.md)**
   - Setup and installation
   - CLI tool usage
   - Component development
   - Code quality standards
   - Git workflow

8. **[Build & Deployment](./docs/08_build-deployment.md)**
   - Build system (Turborepo)
   - Bundle optimization
   - CI/CD pipeline
   - Version management
   - NPM publishing

### 📋 Planning & Business

9. **[Roadmap](./docs/09_roadmap.md)**
   - Development timeline
   - Component priorities
   - Performance goals
   - Community milestones
   - Risk mitigation

10. **[Business Model](./docs/10_business-model.md)**
    - Open-core strategy
    - Premium offerings
    - Revenue projections
    - Marketing strategy
    - Competitive advantages

## Component Library

### Phase 1: Foundation (Available in MVP)

- **Button** - Filled, outlined, text, elevated, tonal variants
- **IconButton** - Icon-only button with variants
- **TextField** - Filled and outlined text input
- **Checkbox** - With indeterminate state
- **Radio** - With radio group
- **Switch** - Toggle switch
- **Typography** - 13 Material type variants
- **Divider** - Horizontal and vertical
- **Chip** - Filter, input, and suggestion chips
- **Card** - Elevated, filled, and outlined cards

### Phase 2: Expansion (Coming Soon)

- **AppBar** - Top navigation bar
- **Navigation Drawer** - Side navigation
- **Navigation Rail** - Compact side navigation
- **Tabs** - Primary and secondary tabs
- **Badge** - Notification and status badges
- **Avatar** - User profile images
- **Progress** - Linear and circular indicators
- **Skeleton** - Loading placeholders

### Phase 3: Advanced Components (Planned)

- **Dialog** - Modal dialogs
- **Menu** - Dropdown and context menus
- **Select** - Dropdown selection
- **Autocomplete** - Search with suggestions
- **DatePicker** - Date selection
- **DataTable** - Sortable, filterable tables
- **Snackbar** - Toast notifications
- **Tooltip** - Contextual information
- **Accordion** - Collapsible sections
- And more...

## Technology Stack

- **React** - 19.x with 18.x backward compatibility
- **TypeScript** - Latest with strict configuration
- **Tailwind CSS** - v4 with CSS Custom Properties
- **CVA** - Type-safe variant management (~0.5kb)
- **Vite** - Library mode for optimal builds
- **Turborepo** - Monorepo management
- **Vitest** - Fast unit testing
- **Playwright** - E2E and visual regression testing
- **Docusaurus** - Documentation site

## Project Structure

```
react-material/
├── packages/
│   ├── core/              # Main component library
│   ├── design-tokens/     # Design system tokens
│   ├── icons/             # Material Icons
│   ├── themes/            # Preset themes
│   └── cli/               # CLI tool
├── apps/
│   ├── docs/              # Documentation site
│   ├── playground/        # Component playground
│   └── examples/          # Example applications
├── docs/                  # Project documentation
└── templates/             # Premium templates
```

## Contributing

We welcome contributions! See our [Development Workflow](./docs/07_development-workflow.md) guide for details.

### Quick Start for Contributors

```bash
# Clone repository
git clone https://github.com/react-material/react-material.git
cd react-material

# Install dependencies
pnpm install

# Build packages
pnpm build

# Run tests
pnpm test

# Start development
pnpm dev
```

## License

**MIT License** - Free for commercial and personal use.

See [LICENSE](./LICENSE) for details.

## Inspiration & Credits

This project is inspired by:

- **[Material Design 3](https://m3.material.io/)** - Google's Material You design system
- **[material-web](https://github.com/material-components/material-web)** - Google's Web Components implementation
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Component philosophy
- **[Radix UI](https://www.radix-ui.com/)** - Unstyled primitives

Full credit to the Google Material Design team and the open-source community.

## Community

- **Documentation**: [react-material.dev](https://react-material.dev) _(coming soon)_
- **GitHub**: [github.com/react-material/react-material](https://github.com/react-material/react-material)
- **Discord**: [discord.gg/react-material](https://discord.gg/react-material) _(coming soon)_
- **Twitter**: [@reactmaterial](https://twitter.com/reactmaterial) _(coming soon)_

## Support

- **Community Support**: GitHub Issues and Discord
- **Enterprise Support**: [Contact us](mailto:support@react-material.dev) for custom support packages
- **Consulting**: Available for custom development and training

## Roadmap

See our detailed [Roadmap](./docs/09_roadmap.md) for development timeline and priorities.

**Current Phase:** Foundation (Phase 1)

- Target: 8 core components by Month 3
- Focus: Architecture, design system, MVP components
- Status: Planning and documentation complete ✅

## Status

🚧 **Under Development** - This project is in active development. The component library is not yet published to NPM.

- [x] Architecture design
- [x] Comprehensive documentation
- [ ] Monorepo setup
- [ ] Core components
- [ ] Testing infrastructure
- [ ] Documentation site
- [ ] NPM publication

**Estimated MVP Release:** Q2 2025

---

**Built with ❤️ using Material Design 3, React, and Tailwind CSS**

_Note: This project is not affiliated with Google or the official Material Design team._
