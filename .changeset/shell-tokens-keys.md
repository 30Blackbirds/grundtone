---
'@grundtone/core': minor
'@grundtone/design-system': minor
'@grundtone/utils': minor
'@grundtone/vue': minor
---

Tokens and helpers for windowed, desktop-like app shells:

- Core: colour tokens `desk`, `deskDot` and `titlebarStripe` (`--color-desk`, `--color-desk-dot`,
  `--color-titlebar-stripe`) with light and dark defaults, in the colour presets, `ThemeColors`, the
  generated SCSS defaults and the Rust tokens. They are required keys of `ThemeColors`, so a
  hand-written `ThemeColors` literal needs them. The backdrop colour for overlays is the existing
  `modalBackdrop`, which GTModal already uses.
- Design system: `.desk` utility and `desk` mixin (dot pattern from the two desk tokens),
  `.window-striped` and `window-titlebar($striped: true)` for a striped window title bar (the
  default title bar is unchanged), and `.animate-rise` with the `gt-rise` keyframes, built from the
  duration and easing tokens and off under `prefers-reduced-motion`.
- Hard shadow: light and dark can use different colours and opacities through each mode's
  `shadowDefinitions`; documented, defaults unchanged.
- Utils: keyboard helpers `isApplePlatform`, `parseKeys`, `normaliseKey`, `describeKey`, `keyLabel`,
  `matchesKeys` and the new `isTypingTarget`.
- Vue: the key helpers moved to `@grundtone/utils` and are still exported from `@grundtone/vue`;
  `useCommandPaletteShortcut` skips its shortcut while focus is in a text field unless the
  combination includes `mod`.
