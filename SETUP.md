# ReactMaterial Setup Guide

## Initial Setup Complete ✅

The following has been created:

### 1. Turborepo Configuration ✅

- `turbo.json` - Build pipeline configuration
- `pnpm-workspace.yaml` - PNPM workspace setup
- `package.json` - Root package with scripts
- `.gitignore` - Git ignore patterns

### 2. Design Tokens Package ✅

- Complete Material Design 3 tokens in OKLCH color space
- Typography scale (13 variants)
- Elevation system (levels 0-5)
- Motion tokens (duration + easing)
- Shape tokens (border radius)
- State layer tokens (hover, focus, pressed)
- CSS generation utilities

### 3. Shared Tooling ✅

- TypeScript configs (`tools/tsconfig/`)
  - `base.json` - Base TS configuration
  - `react-library.json` - React library config

## Next Steps to Complete

### 1. Install Dependencies

```bash
# Install root dependencies
pnpm install

# This will install turbo, prettier, typescript
```

### 2. Set up Core Package

Create `packages/core/package.json`:

```json
{
  "name": "@react-material/core",
  "version": "0.0.0",
  "description": "Material Design 3 React component library",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "sideEffects": ["*.css"],
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    },
    "./styles": "./dist/index.css"
  },
  "scripts": {
    "build": "vite build",
    "dev": "vite build --watch",
    "type-check": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "clean": "rm -rf dist"
  },
  "dependencies": {
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1"
  },
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0",
    "react-dom": "^18.0.0 || ^19.0.0"
  },
  "devDependencies": {
    "@react-material/design-tokens": "workspace:*",
    "@react-material/tsconfig": "workspace:*",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.2",
    "@types/react": "^19.0.6",
    "@types/react-dom": "^19.0.2",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "jsdom": "^25.0.1",
    "postcss": "^8.4.49",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "tailwindcss": "^4.1.14",
    "typescript": "^5.7.2",
    "vite": "^6.0.7",
    "vite-plugin-dts": "^4.3.0",
    "vitest": "^2.1.8"
  }
}
```

### 3. Create Core Package Files

**packages/core/vite.config.ts**:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      include: ['src/**/*'],
      exclude: ['**/*.test.tsx', '**/*.stories.tsx']
    })
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es', 'cjs']
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        exports: 'named'
      }
    },
    sourcemap: true,
    minify: 'esbuild'
  }
})
```

**packages/core/tailwind.config.ts**:

```typescript
import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'oklch(var(--md-sys-color-primary) / <alpha-value>)',
        'on-primary': 'oklch(var(--md-sys-color-on-primary) / <alpha-value>)'
        // ... add all Material 3 colors
      }
    }
  }
} satisfies Config
```

### 4. Create Component Structure

```bash
mkdir -p packages/core/src/{components/Button,hooks,utils,theme,styles}
```

**packages/core/src/utils/cn.ts**:

```typescript
import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
```

**packages/core/src/components/Button/Button.types.ts**:

```typescript
import type { VariantProps } from 'class-variance-authority'
import type { buttonVariants } from './Button.styles'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
}
```

**packages/core/src/components/Button/Button.styles.ts**:

```typescript
import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center',
    'rounded-full',
    'font-medium',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    'relative overflow-hidden',
    'before:absolute before:inset-0 before:rounded-full',
    'before:bg-current before:opacity-0',
    'before:transition-opacity before:duration-200',
    'hover:before:opacity-10',
    'active:before:opacity-15'
  ],
  {
    variants: {
      variant: {
        filled: 'bg-primary text-on-primary shadow-md hover:shadow-lg',
        outlined: 'border-2 border-outline text-primary',
        text: 'text-primary',
        elevated: 'bg-surface-container-low text-primary shadow-md',
        tonal: 'bg-secondary-container text-on-secondary-container'
      },
      size: {
        small: 'h-10 px-4 text-sm',
        medium: 'h-11 px-6 text-base',
        large: 'h-12 px-8 text-lg'
      },
      fullWidth: {
        true: 'w-full'
      }
    },
    defaultVariants: {
      variant: 'filled',
      size: 'medium'
    }
  }
)
```

**packages/core/src/components/Button/Button.tsx**:

```typescript
import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import { buttonVariants } from './Button.styles'
import type { ButtonProps } from './Button.types'

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant,
    size,
    fullWidth,
    loading,
    disabled,
    startIcon,
    endIcon,
    children,
    className,
    ...props
  }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        {...props}
      >
        {loading && <span className="mr-2">⏳</span>}
        {!loading && startIcon && <span className="mr-2">{startIcon}</span>}
        {children}
        {endIcon && <span className="ml-2">{endIcon}</span>}
      </button>
    )
  }
)

Button.displayName = 'Button'
```

### 5. Create Playground App

```bash
pnpm create vite apps/playground --template react-ts
```

Then update `apps/playground/package.json`:

```json
{
  "dependencies": {
    "@react-material/core": "workspace:*",
    "@react-material/design-tokens": "workspace:*",
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.6",
    "@types/react-dom": "^19.0.2",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^4.1.14",
    "typescript": "^5.7.2",
    "vite": "^6.0.7"
  }
}
```

### 6. Build and Test

```bash
# Build all packages
pnpm build

# Run playground
pnpm --filter playground dev

# Run tests
pnpm test
```

## Package Versions (October 2025)

All packages use the latest stable versions:

- React: 19.2.0
- React DOM: 19.2.0
- TypeScript: 5.7.2
- Vite: 6.0.7
- Tailwind CSS: 4.1.14
- CVA (class-variance-authority): 0.7.1
- Vitest: 2.1.8
- Turbo: 2.3.3
- PNPM: 9.15.1
- Node.js: >=22.0.0
- @vitejs/plugin-react: 4.3.4
- @testing-library/react: 16.1.0
- PostCSS: 8.4.49
- Autoprefixer: 10.4.20

## Architecture Summary

```
react-material/
├── packages/
│   ├── design-tokens/       ✅ Complete - Material 3 tokens
│   └── core/                ⏳ To create - React components
├── apps/
│   └── playground/          ⏳ To create - Development app
├── tools/
│   └── tsconfig/            ✅ Complete - Shared configs
├── docs/                    ✅ Complete - Documentation
├── turbo.json               ✅ Complete
├── pnpm-workspace.yaml      ✅ Complete
└── package.json             ✅ Complete
```

## Next Actions

1. Run `pnpm install` to install all dependencies
2. Create the core package with Button component
3. Set up the playground app
4. Test the build pipeline with `pnpm build`
5. Start development with `pnpm dev`
