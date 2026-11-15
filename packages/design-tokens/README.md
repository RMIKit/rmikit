# @rmikit/design-tokens

Design tokens for **RMIKit**, based on the Material Design 3 guidelines: color (OKLCH), typography, elevation, motion, shape and state layers. They ship as typed TypeScript values and as a standalone CSS file.

```bash
npm install @rmikit/design-tokens
```

## CSS

```ts
import '@rmikit/design-tokens/tokens.css'
```

This defines `--md-sys-*` custom properties on `:root`, with dark colors applied for `prefers-color-scheme: dark` or `data-theme="dark"`. Colors are bare OKLCH channels (`0.515 0.177 286.75`), read with `oklch(var(--md-sys-color-primary))`.

You don't need this package to use `@rmikit/core`, whose stylesheet already contains everything the components need. Use it for building your own components on the same tokens.

## TypeScript

```ts
import { lightColorTokens, darkColorTokens } from '@rmikit/design-tokens/colors'
import { typographyScale } from '@rmikit/design-tokens/typography'
import { elevation } from '@rmikit/design-tokens/elevation'
import { generateAllTokensCSS } from '@rmikit/design-tokens'

lightColorTokens.primary        // 'oklch(0.515 0.177 286.75)'
typographyScale.bodyLarge       // { fontSize: '16px', lineHeight: '24px', … }
generateAllTokensCSS()          // the same CSS as tokens.css, as a string
```

Subpath exports: `/colors`, `/typography`, `/elevation`, `/motion`, `/shape`, `/state`, `/tokens.css`. ESM only.

Not affiliated with Google LLC.

MIT © 2026 Nitin Jaiswal
