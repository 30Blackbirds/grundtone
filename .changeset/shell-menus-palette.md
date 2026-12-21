---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

Building blocks for an application shell:

- `GTOverflowMenu`: `#trigger` slot (the trigger stays the menu button), `groups` with visible
  labels (`role="group"`) and separators, per-item `icon`, `hint` and `hintLabel`, a `#footer` slot
  outside the menu, and `href` items that are real links (`target`, `rel`, `mailto:`) while still
  emitting `select`; `rel="noopener noreferrer"` is set for `target="_blank"`. An open menu keeps
  Escape to itself. `items` works as before.
- `GTModal`: `variant="window"` (the window card's frame and title bar, from shared mixins), `size`
  (`sm`, `md` default, `lg`, `full`), `#titlebar` slot, `initialFocus`. Escape stops at the modal
  that handles it, so stacked layers close one at a time. A modal that mounts open now gets its
  focus trap and scroll lock.
- `GTKbd`: keycaps for a key combination with platform labels (⌘ / Ctrl), SSR-safe, readable
  accessible name.
- `GTCommandPalette`: combobox with a grouped listbox in a modal, built-in or caller filtering,
  loading, error and empty states, key hints, `#item-trailing` slot; `useCommandPaletteShortcut` for
  ⌘K / Ctrl+K.
- Design system: plain CSS for `.kbd`, `.command-palette`, the new overflow-menu parts and the modal
  sizes and window variant; `window-frame`, `window-titlebar` and `window-title` mixins.
- Nuxt: the new components and composable are auto-imported.
- MCP: republished so the catalog includes the new components; tests guard the catalog.
