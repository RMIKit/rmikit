# RMIKit

A React UI kit that implements the [Material Design 3](https://m3.material.io/) guidelines, built with React 19, Tailwind CSS v4 and TypeScript. Colors use the OKLCH color space, and every visual property (color, type, spacing, shape, elevation) is a CSS custom property you can retheme at runtime.

> **Status: 0.1 — early.** The component set is small and the API may change before 1.0.

## Packages

| Package | Description |
| --- | --- |
| [`@rmikit/core`](packages/core) | React components and the compiled stylesheet |
| [`@rmikit/design-tokens`](packages/design-tokens) | Design tokens as TypeScript values and a standalone `tokens.css` |

## Quick start

```bash
npm install @rmikit/core
# or: pnpm add @rmikit/core / yarn add @rmikit/core
```

```tsx
import { Button, TextField } from '@rmikit/core'
import '@rmikit/core/styles.css'

export function SignUp() {
  return (
    <form className="flex flex-col gap-4">
      <TextField label="Email" type="email" required />
      <Button type="submit">Create account</Button>
    </form>
  )
}
```

`styles.css` is precompiled: it works whether or not your app uses Tailwind, and it does **not** include a CSS reset, so your existing base styles are left alone. React 18 and 19 are supported.

New here? Read **[Getting started](documentation/getting-started.md)**: install, a full form example, theming, dark mode and framework notes.

## Components

Button · Card · Checkbox · Chip · FAB · IconButton · Radio · Select · Slider · Switch · TextField

Every component forwards its `ref`, accepts `className` and `style`, and passes other props through to the underlying element. See **[documentation/components.md](documentation/components.md)** for each component's props.

## Theming

Override any token after importing the stylesheet:

```css
:root {
  --md-sys-color-primary: 0.55 0.2 150;          /* bare OKLCH channels: L C H */
  --md-sys-color-on-primary: 1 0 0;
  --md-sys-shape-corner-large: 8px;
  --md-sys-typescale-font-family-base: 'Inter', sans-serif;
}
```

Dark mode follows the OS by default. Set `data-theme="dark"` or `data-theme="light"` on `<html>` to force it. See **[documentation/theming.md](documentation/theming.md)** for the full token list and for generating a palette from a seed color.

## Playground

The repo includes a playground app with live demos of every component, a theme editor (seed colors, typography, spacing, shape, elevation) that downloads your theme as CSS, and the full documentation built in (Getting Started, Components API, Theming).

```bash
pnpm install
pnpm dev        # opens the playground at http://localhost:9500
```

## Development

Requirements: Node.js ≥ 22.22, pnpm ≥ 12.

```bash
pnpm install
pnpm build       # build all packages
pnpm test        # run unit tests
pnpm lint
pnpm type-check
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the repository layout and workflow.

## Trademarks

RMIKit is an independent open-source project. It is **not affiliated with, endorsed by, or sponsored by Google LLC**. "Material Design" is used here only to describe the design guidelines this library follows. React is a trademark of Meta Platforms, Inc.

## License

[MIT](LICENSE) © 2026 Nitin Jaiswal
