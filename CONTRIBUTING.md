# Contributing to RMIKit

Thanks for your interest! Bug reports, fixes and new components are welcome.

## Setup

Requirements: Node.js ≥ 22.22 and pnpm ≥ 12 (`corepack enable` picks the pinned version).

```bash
pnpm install
pnpm dev          # playground at http://localhost:9500, with hot reload of core sources
```

## Repository layout

```
packages/core            React components (@rmikit/core)
  src/components/<Name>/ <Name>.tsx, <Name>.types.ts, <Name>.styles.ts (cva), tests
  src/styles.css         source for the published dist/styles.css (Tailwind v4)
packages/design-tokens   Token values and generated tokens.css (@rmikit/design-tokens)
apps/playground          Vite app with component showcases and a theme editor
tools/tsconfig           Shared TypeScript configs
documentation/           User-facing docs
```

## Before opening a pull request

```bash
pnpm build && pnpm test && pnpm lint && pnpm type-check
```

- CI (GitHub Actions) runs the same build, lint, type-check and test steps on every push to `main` and on every pull request.
- Add or update tests for behaviour changes (`packages/core/src/**/*.test.tsx`, Vitest + Testing Library).
- New components should forward refs, accept `className`/`style`, pass other props to the native element, and read colors via `oklch(var(--md-sys-color-…))`.
- Keep components accessible: native elements where possible, labels linked to controls, keyboard support for anything clickable.
- Update `documentation/components.md` and `CHANGELOG.md`.

## License

By contributing you agree that your contributions are licensed under the [MIT License](LICENSE).
