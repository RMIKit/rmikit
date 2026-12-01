<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/banner-dark.png">
    <img alt="RMIKit: Material Design 3 components for React, styled with Tailwind CSS v4" src="media/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <b>Accessible Material Design 3 components for React.</b><br>
  Styled with <a href="https://tailwindcss.com">Tailwind CSS v4</a>. Retheme everything at runtime with OKLCH design tokens.
</p>

<!-- Row 1 (live stats) lights up once the repo is public, CI has run, and @rmikit/core is published to npm. -->
<p align="center">
  <a href="https://github.com/RMIKit/rmikit/actions/workflows/ci.yml"><img alt="CI status" src="https://img.shields.io/github/actions/workflow/status/RMIKit/rmikit/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=1b1830"></a>
  <a href="https://www.npmjs.com/package/@rmikit/core"><img alt="npm version" src="https://img.shields.io/npm/v/@rmikit/core?style=for-the-badge&logo=npm&logoColor=white&label=npm&labelColor=1b1830&color=cb3837"></a>
  <a href="https://www.npmjs.com/package/@rmikit/core"><img alt="npm downloads" src="https://img.shields.io/npm/dm/@rmikit/core?style=for-the-badge&logo=npm&logoColor=white&label=downloads&labelColor=1b1830&color=7c5cff"></a>
  <a href="https://bundlephobia.com/package/@rmikit/core"><img alt="Bundle size" src="https://img.shields.io/bundlephobia/minzip/@rmikit/core?style=for-the-badge&label=min%2Bgzip&labelColor=1b1830&color=00b894"></a>
  <a href="https://github.com/RMIKit/rmikit/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/RMIKit/rmikit?style=for-the-badge&logo=github&logoColor=white&labelColor=1b1830&color=f5c518"></a>
  <a href="https://github.com/RMIKit/rmikit/commits/main"><img alt="Last commit" src="https://img.shields.io/github/last-commit/RMIKit/rmikit?style=for-the-badge&logo=git&logoColor=white&labelColor=1b1830&color=ff7a59"></a>
</p>
<p align="center">
  <img alt="React 18 and 19" src="https://img.shields.io/badge/React-18%20%7C%2019-149eca?style=flat-square&logo=react&logoColor=61dafb&labelColor=1b1830">
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind%20CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=38bdf8&labelColor=1b1830">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=3178c6&labelColor=1b1830">
  <img alt="OKLCH theming" src="https://img.shields.io/badge/theming-OKLCH-b69df8?style=flat-square&logo=css&logoColor=b69df8&labelColor=1b1830">
  <img alt="Accessible" src="https://img.shields.io/badge/a11y-built%20in-00b894?style=flat-square&labelColor=1b1830">
  <img alt="Dark mode" src="https://img.shields.io/badge/dark%20mode-ready-5b5b8f?style=flat-square&labelColor=1b1830">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-7c5cff?style=flat-square&logo=opensourceinitiative&logoColor=white&labelColor=1b1830"></a>
  <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-ff7a59?style=flat-square&logo=github&logoColor=white&labelColor=1b1830"></a>
</p>

<p align="center">
  <a href="documentation/getting-started.md"><b>Getting started</b></a> ·
  <a href="documentation/components.md"><b>Components</b></a> ·
  <a href="documentation/theming.md"><b>Theming</b></a> ·
  <a href="https://rmikit.github.io/rmikit/"><b>Live playground</b></a>
</p>

<!-- TRAILER: after creating the GitHub repo, drag media/rmikit-trailer.mp4 into this README in the
     GitHub web editor. GitHub uploads it and inserts a player link here. -->

<p align="center">
  <img alt="RMIKit demo: live retheming in the playground" src="media/rmikit-demo.gif" width="100%">
</p>

> **Status: 0.1, early.** The component set is small and the API may still change before 1.0. Feedback is very welcome.

## ✨ Why RMIKit

<table>
  <tr>
    <td width="33%" valign="top"><h3>🎨 Tailwind CSS v4</h3>Every component is styled with Tailwind. The stylesheet ships <b>precompiled</b>, so it works with or without Tailwind in your app.</td>
    <td width="33%" valign="top"><h3>🌈 Live OKLCH theming</h3>Every color, font, radius and shadow is a CSS variable. Change one token and the whole UI follows. No rebuild needed.</td>
    <td width="33%" valign="top"><h3>♿ Accessible by default</h3>Native elements, labels linked to controls, <code>aria-*</code> wiring, keyboard support and proper roles.</td>
  </tr>
  <tr>
    <td valign="top"><h3>🌗 Dark mode built in</h3>Follows the OS automatically, or force it with <code>data-theme="dark"</code>.</td>
    <td valign="top"><h3>⚛️ Feels like HTML</h3>Refs forward to native elements and every prop passes through, so it works with forms, <code>FormData</code> and form libraries. Next.js ready (<code>"use client"</code>).</td>
    <td valign="top"><h3>🪶 Small and honest</h3>Two tiny runtime dependencies (<code>clsx</code>, <code>cva</code>). No CSS reset, no global side effects, MIT licensed.</td>
  </tr>
</table>

## 🚀 Quick start

```bash
npm install @rmikit/core
```

```tsx
import '@rmikit/core/styles.css'
import { Button, Switch, TextField } from '@rmikit/core'

export function Settings() {
  return (
    <form>
      <TextField label="Email" type="email" helperText="We never share it" />
      <Switch label="Product updates" defaultChecked />
      <Button type="submit">Save</Button>
    </form>
  )
}
```

That's the whole setup: one package, one stylesheet. Continue with **[Getting started →](documentation/getting-started.md)**

## 🧩 Components

| Component | Highlights |
| --- | --- |
| **Button** | `filled` `outlined` `text` `elevated` `tonal` · loading state · icons |
| **TextField** | `filled` `outlined` · label, helper and error text · icons |
| **Select** | Native `<select>` with label, helper and error text |
| **Checkbox** | `indeterminate` · error state |
| **Radio** | Native radio groups |
| **Switch** | `role="switch"` · controlled or uncontrolled |
| **Slider** | Native range input · optional value display |
| **Chip** | Toggle (`aria-pressed`), deletable, keyboard operable |
| **Card** | `filled` `outlined` `elevated` · elevation 0–5 |
| **FAB** | `primary` `secondary` `tertiary` · extended with label |
| **IconButton** | `filled` `outlined` `text` |

Every prop is documented in **[documentation/components.md](documentation/components.md)**.

## 🎨 Theme it in seconds

```css
/* after @rmikit/core/styles.css */
:root {
  --md-sys-color-primary: 0.55 0.2 150;   /* OKLCH: lightness chroma hue */
  --md-sys-color-on-primary: 1 0 0;
  --md-sys-shape-corner-large: 8px;
  --md-sys-typescale-font-family-base: 'Inter', sans-serif;
}
```

Or skip the typing: open the playground, click **🎨 Customize**, pick seed colors and fonts, and hit **Download CSS**. Full token reference: **[Theming →](documentation/theming.md)**

<table>
  <tr>
    <td><img alt="RMIKit playground in light mode" src="media/screenshot-light.png"></td>
    <td><img alt="RMIKit playground in dark mode" src="media/screenshot-dark.png"></td>
  </tr>
  <tr>
    <td align="center">Light</td>
    <td align="center">Dark</td>
  </tr>
</table>

## 🌬️ Tailwind or not, it works either way

- **Without Tailwind:** import `@rmikit/core/styles.css`. It's compiled with Tailwind at build time, so your app needs no Tailwind setup.
- **With Tailwind v4:** keep using Tailwind for layout. RMIKit's stylesheet uses Tailwind's cascade layers and adds no reset. You can also map RMIKit's tokens into your own utilities (`bg-primary`, `text-on-surface`, …). See [Using RMIKit with Tailwind](documentation/theming.md#using-with-tailwind-in-your-app).

## 🛝 Playground

**Try it online: [rmikit.github.io/rmikit](https://rmikit.github.io/rmikit/)**. The playground has live demos of every component, the theme editor, and the full docs built in. To run it locally:

```bash
git clone https://github.com/RMIKit/rmikit.git
cd rmikit
pnpm install
pnpm dev        # http://localhost:9500
```

## 📦 Packages

| Package | Description |
| --- | --- |
| [`@rmikit/core`](packages/core) | React components and the precompiled stylesheet |
| [`@rmikit/design-tokens`](packages/design-tokens) | Design tokens as TypeScript values and a standalone `tokens.css` |

## 🗺️ Roadmap (proposed)

- [x] 11 core components, theming, dark mode, accessibility pass
- [ ] Dialog, Menu, Tabs, Snackbar, Tooltip
- [ ] Navigation bar and rail
- [ ] Hosted docs and playground site
- [ ] Visual regression tests

Have an idea? [Open an issue](https://github.com/RMIKit/rmikit/issues). PRs are welcome.

## 🤝 Contributing

Requirements: Node.js ≥ 22.22 and pnpm ≥ 12.

```bash
pnpm install
pnpm build && pnpm test && pnpm lint && pnpm type-check
```

See **[CONTRIBUTING.md](CONTRIBUTING.md)** for the repository layout and guidelines.

## 🙏 Built with

| Project | Used for | License |
| --- | --- | --- |
| [Tailwind CSS](https://tailwindcss.com) v4 | All component styling; compiles the shipped `styles.css` | MIT |
| [React](https://react.dev) | Component model (peer dependency) | MIT |
| [class-variance-authority](https://cva.style) | Component variants (runtime dependency) | Apache-2.0 |
| [clsx](https://github.com/lukeed/clsx) | Class name composition (runtime dependency) | MIT |
| [Material Design 3](https://m3.material.io/) | Design guidelines the components follow | — |
| [material-color-utilities](https://github.com/material-foundation/material-color-utilities) | Seed-color palettes in the playground only | Apache-2.0 |
| [culori](https://culorijs.org/) | OKLCH conversion in the playground only | MIT |
| [Lucide](https://lucide.dev) | Icons in the playground only | ISC |
| [marked](https://marked.js.org) | Rendering the docs in the playground only | MIT |

The compiled `styles.css` keeps Tailwind's MIT license banner.

## ™️ Trademarks

RMIKit is an independent open-source project. It is **not affiliated with, endorsed by, or sponsored by Google LLC, Tailwind Labs Inc., or Meta Platforms, Inc.** "Material Design" is used here only to describe the design guidelines this library follows. Tailwind CSS is a trademark of Tailwind Labs Inc. React is a trademark of Meta Platforms, Inc.

## 📄 License

[MIT](LICENSE) © 2026 Nitin Jaiswal

<p align="center"><br>If RMIKit saves you time, please consider giving it a ⭐. It helps others find it.</p>
