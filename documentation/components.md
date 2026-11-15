# Components

All components are exported from `@rmikit/core` and need the stylesheet once in your app:

```tsx
import '@rmikit/core/styles.css'
```

Common behaviour:

- Every component uses `forwardRef`; the ref points at the underlying native element listed for each component.
- `className` and `style` are accepted and merged with the component's own.
- Any other prop is passed through to the native element (`onClick`, `name`, `disabled`, `aria-*`, `data-*`, …).
- `size` is `'small' | 'medium' | 'large'` wherever it appears (default `'medium'`).

---

## Button

```tsx
<Button variant="filled" onClick={save}>Save</Button>
<Button variant="outlined" startIcon={<Icon />}>Back</Button>
<Button loading>Saving…</Button>
```

Element: `<button>`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'filled' \| 'outlined' \| 'text' \| 'elevated' \| 'tonal'` | `'filled'` | |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `fullWidth` | `boolean` | `false` | Stretches to the container width |
| `loading` | `boolean` | `false` | Shows a spinner, disables the button, sets `aria-busy` |
| `startIcon` / `endIcon` | `ReactNode` | | |

Like a native `<button>`, the default `type` is `submit`. Pass `type="button"` for buttons inside forms that shouldn't submit them.

## Card

```tsx
<Card variant="elevated" elevation={2}>…</Card>
```

Element: `<div>`

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `'filled' \| 'outlined' \| 'elevated'` | `'filled'` |
| `elevation` | `0 \| 1 \| 2 \| 3 \| 4 \| 5` | `0` (ignored for `outlined`) |

## Checkbox

```tsx
<Checkbox label="Accept terms" required />
<Checkbox label="Select all" checked={all} indeterminate={some} onChange={toggleAll} />
```

Element: `<input type="checkbox">` (wrapped in a `<label>`)

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | | Clicking the label toggles the box |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `error` | `boolean` | `false` | Error colour and `aria-invalid` |
| `indeterminate` | `boolean` | `false` | Sets the DOM `indeterminate` state |

## Chip

```tsx
<Chip label="React" />
<Chip label="Vue" selected={on} onClick={() => setOn(!on)} />
<Chip label="Svelte" onDelete={() => remove('svelte')} />
```

Element: `<div>`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | (required) | |
| `variant` | `'filled' \| 'outlined'` | `'filled'` | |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `icon` | `ReactNode` | | Leading icon (decorative) |
| `selected` | `boolean` | `false` | Exposed as `aria-pressed` when clickable |
| `disabled` | `boolean` | `false` | |
| `onDelete` | `() => void` | | Renders a remove button labelled "Remove {label}" |

When `onClick` is set, the chip becomes a toggle button: it's focusable, responds to Enter and Space, and exposes `role="button"`.

## FAB (floating action button)

```tsx
<FAB icon={<PlusIcon />} aria-label="Create" />
<FAB variant="secondary" icon={<PencilIcon />} label="Compose" extended />
```

Element: `<button>`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | (required) | |
| `variant` | `'primary' \| 'secondary' \| 'tertiary'` | `'primary'` | Uses the matching container colour |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `label` | `string` | | Shown only when `extended` is set |
| `extended` | `boolean` | `false` | Pill shape with a visible label |

An icon-only FAB needs an `aria-label`.

## IconButton

```tsx
<IconButton icon={<HeartIcon />} aria-label="Like" variant="filled" />
```

Element: `<button>`

| Prop | Type | Default |
| --- | --- | --- |
| `icon` | `ReactNode` | (required) |
| `variant` | `'filled' \| 'outlined' \| 'text'` | `'text'` |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` |

Always give an `aria-label`; the button has no visible text.

## Radio

```tsx
<Radio name="plan" value="free" label="Free" defaultChecked />
<Radio name="plan" value="pro" label="Pro" />
```

Element: `<input type="radio">` (wrapped in a `<label>`)

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` |
| `error` | `boolean` | `false` |

Group radios with the same `name`.

## Select

```tsx
<Select
  label="Country"
  options={[
    { value: 'in', label: 'India' },
    { value: 'us', label: 'United States' },
  ]}
  helperText="Used for shipping"
/>
```

Element: `<select>`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `options` | `{ value: string; label: string; disabled?: boolean }[]` | (required) | |
| `label` | `string` | | Linked to the select with `htmlFor` |
| `variant` | `'filled' \| 'outlined'` | `'filled'` | |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `helperText` | `string` | | Linked with `aria-describedby` |
| `error` | `boolean` | `false` | Sets `aria-invalid` |
| `errorMessage` | `string` | | Replaces `helperText` while `error` is set |
| `fullWidth` | `boolean` | `false` | |

If you don't pass an `id`, a unique one is generated.

## Slider

```tsx
<Slider label="Volume" min={0} max={100} value={volume} onChange={(e) => setVolume(+e.target.value)} showValue />
```

Element: `<input type="range">`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | | Linked to the input |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `showValue` | `boolean` | `false` | Displays `value`; use it with a controlled `value` |

## Switch

```tsx
<Switch label="Wi-Fi" defaultChecked />
<Switch label="Bluetooth" checked={bt} onChange={(e) => setBt(e.target.checked)} />
```

Element: `<input type="checkbox" role="switch">` (visually hidden, inside a `<label>`)

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` |

Works controlled (`checked` + `onChange`) or uncontrolled (`defaultChecked`).

## TextField

```tsx
<TextField label="Email" type="email" helperText="We'll never share it" />
<TextField label="Password" type="password" error errorMessage="Too short" variant="outlined" />
```

Element: `<input>`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | | Linked to the input with `htmlFor` |
| `variant` | `'filled' \| 'outlined'` | `'filled'` | |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `helperText` | `string` | | Linked with `aria-describedby` |
| `error` | `boolean` | `false` | Sets `aria-invalid` |
| `errorMessage` | `string` | | Replaces `helperText` while `error` is set |
| `fullWidth` | `boolean` | `false` | |
| `startIcon` / `endIcon` | `ReactNode` | | Decorative icons inside the field |

If you don't pass an `id`, a unique one is generated. Any `aria-describedby` you pass is kept alongside the helper text.

## `cn` utility

`cn(...classes)` is a re-export of [`clsx`](https://github.com/lukeed/clsx) for building class strings. It doesn't resolve Tailwind conflicts: if you override a utility the component already sets, use a more specific class or the `style` prop.
