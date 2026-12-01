# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [0.1.0] — Unreleased

First public release.

### Added
- `@rmikit/core`: Button, Card, Checkbox, Chip, FAB, IconButton, Radio, Select, Slider, Switch, TextField.
- Precompiled `@rmikit/core/styles.css` with default light and dark tokens. Works without Tailwind in the consuming app and includes no CSS reset.
- `@rmikit/design-tokens`: TypeScript token values plus a generated `tokens.css`.
- Dark mode via `prefers-color-scheme`, overridable with `data-theme="dark" | "light"`.
- Playground app with component demos, a live theme editor with CSS export, and built-in docs (Getting Started, Components API, Theming).
- `documentation/getting-started.md` usage guide.
- Components ship with a `"use client"` directive for React Server Components frameworks.

### Accessibility
- TextField, Select and Slider labels are linked to their controls. Helper and error text are linked with `aria-describedby`, and the error state sets `aria-invalid`.
- Switch is exposed as `role="switch"`.
- A clickable Chip is focusable and keyboard operable, with `aria-pressed` for `selected`. The delete button is labelled "Remove {label}" and no longer submits surrounding forms.
- A loading Button sets `aria-busy`.

### Fixed
- Checkbox `indeterminate` now works with callback refs.
- Switch forwards `className`.
- Runtime dependencies (`clsx`, `class-variance-authority`) are no longer bundled into the build.
- Components render correctly in apps without a CSS reset: Button, IconButton and FAB no longer pick up the browser's default button background, border, padding or font, and the Chip delete button is unstyled by default.
- Checkbox and Radio use the theme's primary color (`accent-color`) instead of the browser default.
