# Theming

RMIKit's look is driven entirely by CSS custom properties. `@rmikit/core/styles.css` defines defaults for all of them; override any of them after that import, globally on `:root` or scoped to any element.

```css
/* app.css — loaded after @rmikit/core/styles.css */
:root {
  --md-sys-color-primary: 0.55 0.2 150;
  --md-sys-shape-corner-large: 8px;
}

.marketing-section {
  --md-sys-color-primary: 0.6 0.25 30;   /* only affects components inside */
}
```

## Color format

Colors are stored as **bare OKLCH channels**, `L C H`, without the `oklch()` wrapper:

```css
--md-sys-color-primary: 0.515 0.177 286.75;
```

Components read them as `oklch(var(--md-sys-color-primary))`, which also allows alpha: `oklch(var(--md-sys-color-primary) / 0.12)`. A hex or `rgb()` value won't work here. Convert it first, for example with [oklch.com](https://oklch.com) or [culori](https://culorijs.org/).

## Dark mode

| Situation | Palette |
| --- | --- |
| No `data-theme` attribute | Follows the OS (`prefers-color-scheme`) |
| `<html data-theme="dark">` | Dark |
| `<html data-theme="light">` | Light, even on a dark OS |

To customise the dark palette, override the colors under the same selectors:

```css
:root[data-theme='dark'] { --md-sys-color-primary: 0.8 0.13 150; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) { --md-sys-color-primary: 0.8 0.13 150; }
}
```

## Generating a palette from a seed color

The quickest way is the playground: run `pnpm dev`, open the **Design Tokens** panel, pick seed colors and typography, then use **Download CSS**. The file contains every `--md-sys-*` token in the right format. Load it after `@rmikit/core/styles.css`.

To do it in code, Google's Apache-2.0 [`@material/material-color-utilities`](https://www.npmjs.com/package/@material/material-color-utilities) generates Material 3 schemes from a seed, and [`culori`](https://culorijs.org/) converts them to OKLCH:

```ts
import { argbFromHex, hexFromArgb, themeFromSourceColor } from '@material/material-color-utilities'
import { oklch } from 'culori'

const toChannels = (argb: number) => {
  const c = oklch(hexFromArgb(argb))!
  return `${c.l.toFixed(3)} ${(c.c ?? 0).toFixed(3)} ${(c.h ?? 0).toFixed(2)}`
}

export function applySeed(hex: string, dark = false) {
  const theme = themeFromSourceColor(argbFromHex(hex))
  const s = dark ? theme.schemes.dark : theme.schemes.light
  const root = document.documentElement.style
  root.setProperty('--md-sys-color-primary', toChannels(s.primary))
  root.setProperty('--md-sys-color-on-primary', toChannels(s.onPrimary))
  root.setProperty('--md-sys-color-primary-container', toChannels(s.primaryContainer))
  root.setProperty('--md-sys-color-on-primary-container', toChannels(s.onPrimaryContainer))
  // …repeat for secondary, tertiary, error, surface, outline
}
```

The playground's `apps/playground/src/contexts/ThemeContext.tsx` is a complete working example.

## Token reference

### Color

Each role has an `on-` partner for content placed on it.

| Token | Used for |
| --- | --- |
| `--md-sys-color-primary` / `on-primary` | Filled buttons, active states |
| `--md-sys-color-primary-container` / `on-primary-container` | Primary FAB, tonal emphasis |
| `--md-sys-color-secondary` / `on-secondary` | |
| `--md-sys-color-secondary-container` / `on-secondary-container` | Tonal buttons, secondary FAB, selected chips |
| `--md-sys-color-tertiary` / `on-tertiary` | |
| `--md-sys-color-tertiary-container` / `on-tertiary-container` | Tertiary FAB |
| `--md-sys-color-error` / `on-error` | Error text and borders |
| `--md-sys-color-error-container` / `on-error-container` | |
| `--md-sys-color-surface` / `on-surface` | Default background and text |
| `--md-sys-color-surface-variant` / `on-surface-variant` | Filled text fields, secondary text |
| `--md-sys-color-surface-container-lowest` … `-highest` | Five tonal surface levels, available for your own layouts (panels, sheets) |
| `--md-sys-color-outline` / `outline-variant` | Borders, dividers |

### Typography

| Token | Default |
| --- | --- |
| `--md-sys-typescale-font-family-base` | system UI font stack |
| `--md-sys-typescale-font-family-accent` | same as base |
| `--md-sys-typescale-base-font-size` | `1rem` (component sizes scale from this) |
| `--md-sys-typescale-line-height` | `1.5` |
| `--md-sys-typescale-letter-spacing` | `0px` |
| `--md-sys-typescale-font-weight-regular` / `-medium` / `-bold` | `400` / `500` / `700` |

### Spacing

| Token | Default |
| --- | --- |
| `--md-sys-spacing-horizontal` | `12px` (horizontal padding unit for buttons and fields) |
| `--md-sys-spacing-vertical` | `5px` (vertical padding unit) |

### Shape

`--md-sys-shape-corner-none` `0px` · `-extra-small` `4px` · `-small` `8px` · `-medium` `12px` · `-large` `16px` · `-extra-large` `28px` · `-full` `9999px`

### Elevation

`--md-sys-elevation-level0` (none) through `--md-sys-elevation-level5`: `box-shadow` values used by Card, Button and FAB.

## Using with Tailwind in your app

RMIKit is built with [Tailwind CSS v4](https://tailwindcss.com), and it fits into Tailwind apps without extra configuration:

- **No setup needed.** `@rmikit/core/styles.css` is already compiled, so you don't need `@source` for RMIKit or a Tailwind preset.
- **No conflicts.** The stylesheet uses Tailwind's own cascade layers (`theme`, `base`, `components`, `utilities`) and adds no preflight. Your Tailwind setup, including its preflight, stays in charge of base styles.
- **Shared tokens.** You can map RMIKit's tokens into your Tailwind theme, so your own markup uses the same live colors as the components and follows theme changes and dark mode:

```css
/* app.css */
@import 'tailwindcss';
@import '@rmikit/core/styles.css';

@theme inline {
  --color-primary: oklch(var(--md-sys-color-primary));
  --color-on-primary: oklch(var(--md-sys-color-on-primary));
  --color-primary-container: oklch(var(--md-sys-color-primary-container));
  --color-on-primary-container: oklch(var(--md-sys-color-on-primary-container));
  --color-secondary-container: oklch(var(--md-sys-color-secondary-container));
  --color-on-secondary-container: oklch(var(--md-sys-color-on-secondary-container));
  --color-surface: oklch(var(--md-sys-color-surface));
  --color-on-surface: oklch(var(--md-sys-color-on-surface));
  --color-surface-container: oklch(var(--md-sys-color-surface-container));
  --color-on-surface-variant: oklch(var(--md-sys-color-on-surface-variant));
  --color-outline: oklch(var(--md-sys-color-outline));
  --color-outline-variant: oklch(var(--md-sys-color-outline-variant));
  --color-error: oklch(var(--md-sys-color-error));
  /* …add any other role from the color table above */
}
```

```tsx
<section className="bg-surface-container text-on-surface rounded-xl p-6 border border-outline-variant">
  <h2 className="text-primary font-semibold">Profile</h2>
  <TextField label="Name" />
</section>
```

Opacity modifiers work too (`bg-primary/10`). The playground (`apps/playground/src/index.css`) uses exactly this setup.
