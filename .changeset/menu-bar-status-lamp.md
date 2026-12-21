---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/icons': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

Menu bar, status lamp, controlled menus and four icons:

- `GTMenuBar`: application menu bar following the WAI-ARIA menubar pattern. Arrow keys move across
  the menus, one menu is open at a time, pointing switches menus once one is open, and letters jump
  to items. Data-driven items with shortcut text, separators, `checked`, `disabled` and `onSelect`;
  slots `start`, `label` and `end`.
- `GTStatusLamp`: status dot with a label (`ok`, `warning`, `error`, `idle`, `busy`), sizes `sm` and
  `md`, optional pulse while busy (off under `prefers-reduced-motion`), the state in words for
  screen readers.
- `GTOverflowMenu`: `v-model:open`; without `open` the menu keeps its own state as before. New item
  field `checked` (`menuitemcheckbox`). Down and Up on the closed trigger open the menu, and letters
  jump to items. A click outside that moves focus, e.g. into a text field, no longer gets its focus
  taken back.
- Icons: `circle-help`, `globe`, `send`, `file-text`.
- Design system: plain CSS for `.menu-bar`, `.status-lamp` and `.overflow-menu__checkmark`.
- Nuxt: the new components are auto-imported.
- MCP: republished so the catalog includes the new components.
