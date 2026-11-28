# Getting started

RMIKit is a set of React components that follow the Material Design 3 guidelines, styled with [Tailwind CSS v4](https://tailwindcss.com). You install one package, import one stylesheet, and use the components like regular HTML elements.

## 1. Install

```bash
npm install @rmikit/core
```

`pnpm add @rmikit/core` and `yarn add @rmikit/core` work too. You need React 18 or 19.

## 2. Import the stylesheet once

Import it at your app's entry point, before your own CSS so that your overrides win:

```tsx
// main.tsx (Vite), src/index.tsx (CRA), or app/layout.tsx (Next.js)
import '@rmikit/core/styles.css'
```

The stylesheet is precompiled. You don't need Tailwind in your app, and it doesn't reset your existing styles.

## 3. Use components

```tsx
import { Button, Card, TextField, Switch } from '@rmikit/core'

export function Settings() {
  return (
    <Card variant="outlined" className="p-6 flex flex-col gap-4">
      <TextField label="Display name" defaultValue="Ada" />
      <Switch label="Email notifications" defaultChecked />
      <Button onClick={() => alert('Saved!')}>Save</Button>
    </Card>
  )
}
```

> The `className` values in these examples (`p-6`, `flex`, `gap-4`) are Tailwind utilities for page layout and aren't part of RMIKit. Without Tailwind, use your own CSS for layout.

Every component:

- forwards its `ref` to the native element (`<button>`, `<input>`, `<select>`, …)
- accepts `className` and `style`
- passes any other prop through (`onClick`, `name`, `required`, `aria-*`, …)

So they work with plain forms, `FormData`, React Hook Form, and anything else that works with native inputs.

## A complete form

```tsx
import { useState } from 'react'
import { Button, Checkbox, Radio, Select, TextField } from '@rmikit/core'

export function SignUp() {
  const [error, setError] = useState('')

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!String(data.get('email')).includes('@')) return setError('Enter a valid email')
    setError('')
    console.log(Object.fromEntries(data))
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 max-w-sm">
      <TextField name="email" label="Email" type="email" error={!!error} errorMessage={error} />
      <Select
        name="country"
        label="Country"
        options={[
          { value: 'in', label: 'India' },
          { value: 'us', label: 'United States' },
        ]}
      />
      <div className="flex gap-4">
        <Radio name="plan" value="free" label="Free" defaultChecked />
        <Radio name="plan" value="pro" label="Pro" />
      </div>
      <Checkbox name="terms" label="I accept the terms" required />
      <Button type="submit">Create account</Button>
    </form>
  )
}
```

## Customize the look

Every color, font, radius and shadow is a CSS variable. Override them after the stylesheet import:

```css
:root {
  --md-sys-color-primary: 0.55 0.2 150;     /* OKLCH channels: lightness chroma hue */
  --md-sys-color-on-primary: 1 0 0;
  --md-sys-typescale-font-family-base: 'Inter', sans-serif;
  --md-sys-shape-corner-large: 8px;
}
```

The easiest way to build a full theme is this playground: open **🎨 Customize**, pick colors and fonts, then click **Download CSS** and include the file after `@rmikit/core/styles.css`. See [Theming](theming.md) for every token.

## Dark mode

Dark mode follows the operating system automatically. To control it yourself, set an attribute on `<html>`:

```ts
document.documentElement.dataset.theme = 'dark'   // or 'light'
```

## Framework notes

- **Next.js (App Router):** import the stylesheet in `app/layout.tsx`. The components are marked `'use client'`, so you can use them directly in Server Component pages.
- **Vite / CRA / Remix:** import the stylesheet in your entry file.
- **Tailwind CSS v4 apps:** RMIKit is built with Tailwind, so the two fit together. Import `tailwindcss` first, then `@rmikit/core/styles.css`, and keep using Tailwind for layout. See [Theming → Using with Tailwind](theming.md#using-with-tailwind-in-your-app) to use RMIKit colors in your own utilities (`bg-primary`, `text-on-surface`).

## Next steps

- [Components API](components.md): props for every component
- [Theming](theming.md): tokens, dark mode, palettes from a seed color
