---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/icons': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

A sortable list and two icons:

- `GTSortableList`: a list people put in order. Drag a row by its grip with a mouse, finger or pen;
  or use the Move up and Move down buttons, or Alt+Up and Alt+Down on the grip. Focus follows the
  moved row and a polite live region reads the new position. `v-model` or `items`, `itemKey`,
  `disabled`; every word is a prop (`moveUpLabel`, `moveDownLabel`, `handleLabel`, `itemText`,
  `announce`), with English defaults. Emits `update:modelValue` and `reorder`
  (`{ from, to, item, items }`). Slots `item` and `actions`. Rows slide into place, except under
  `prefers-reduced-motion`.
- Icons: `grip-vertical` and `more-horizontal`, from Lucide.
- Design system: plain CSS for `.sortable-list`.
- Nuxt: `GTSortableList` is auto-imported.
- MCP: republished so the catalog includes the new component.
