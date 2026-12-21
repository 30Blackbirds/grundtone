---
'@grundtone/core': minor
'@grundtone/design-system': minor
'@grundtone/utils': minor
'@grundtone/vue': minor
'@grundtone/mcp': patch
'@grundtone/react-native': patch
---

Tokens and helpers for windowed, desktop-like app shells:

- Core: colour tokens `desk`, `deskDot` and `titlebarStripe` (`--color-desk`, `--color-desk-dot`,
  `--color-titlebar-stripe`) with light and dark defaults, in the colour presets, `ThemeColors`, the
  generated SCSS defaults and the Rust tokens. They are optional keys of `ThemeColors`, so a
  hand-written full colour set without them still compiles; `createTheme()` fills them from the
  presets. The backdrop colour for overlays is the existing `modalBackdrop`, which GTModal already
  uses.
- Design system: `.desk` utility and `desk` mixin (dot pattern from the two desk tokens),
  `.window-striped` and `window-titlebar($striped: true)` for a striped window title bar (the
  default title bar is unchanged), and `.animate-rise` with the `gt-rise` keyframes, built from the
  duration and easing tokens and off under `prefers-reduced-motion`.
- Hard shadow: new tokens `--shadow-hard-x`, `--shadow-hard-y` and `--shadow-hard-color` (defaults
  `4px`, `4px`, `var(--color-border-strong)`); `--shadow-hard` is built from them, so the rendered
  shadow is unchanged. `createTheme` takes an optional `shadowHard: { x, y, color }` per mode, and
  `applyThemeToDOM` / `applyThemeTokens` write the parts. A theme can set only the colour.
  `shadowDefinitions.hard` still wins when set.
- MCP: `grundtone_list_tokens` no longer cuts values at the first comma (`rgba(...)`,
  `cubic-bezier(...)`), and lists the hard shadow parts.
- Utils: keyboard helpers `isApplePlatform`, `parseKeys`, `normaliseKey`, `describeKey`, `keyLabel`,
  `matchesKeys` and the new `isTypingTarget`.
- Vue: the key helpers moved to `@grundtone/utils` and are still exported from `@grundtone/vue`;
  `useCommandPaletteShortcut` skips its shortcut while focus is in a text field unless the
  combination includes `mod`.
- React Native: `shadowToRN` falls back to the layer colour when a colour token is not set, which
  the optional desk keys make possible in the types.
