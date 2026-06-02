/**
 * Material Design 3 State Layer System
 */

export const state = {
  hover: 0.08,
  focus: 0.12,
  pressed: 0.12,
  dragged: 0.16
} as const

export function generateStateCSS(): string {
  return `:root {
  --md-sys-state-hover-state-layer-opacity: ${state.hover};
  --md-sys-state-focus-state-layer-opacity: ${state.focus};
  --md-sys-state-pressed-state-layer-opacity: ${state.pressed};
  --md-sys-state-dragged-state-layer-opacity: ${state.dragged};
}
`
}
