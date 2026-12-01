# @rmikit/core

React components for **RMIKit**, a UI kit that implements the Material Design 3 guidelines. Styled with Tailwind CSS v4 and themable through OKLCH CSS custom properties.

```bash
npm install @rmikit/core
```

```tsx
import { Button, TextField } from '@rmikit/core'
import '@rmikit/core/styles.css'

export function Example() {
  return (
    <>
      <TextField label="Email" type="email" />
      <Button>Submit</Button>
    </>
  )
}
```

- **Components:** Button, Card, Checkbox, Chip, FAB, IconButton, Radio, Select, Slider, Switch, TextField
- **Styles:** `@rmikit/core/styles.css` is precompiled and needs no Tailwind setup in your app. It includes no CSS reset.
- **Peer dependencies:** `react` and `react-dom` 18 or 19

Documentation: [components](https://github.com/RMIKit/rmikit/blob/main/documentation/components.md) · [theming](https://github.com/RMIKit/rmikit/blob/main/documentation/theming.md)

Not affiliated with Google LLC. "Material Design" describes the guidelines this library follows.

MIT © 2026 Nitin Jaiswal
