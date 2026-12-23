---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

Tree view and split pane for document and file editors:

- `GTTreeView`: hierarchical list following the WAI-ARIA tree pattern. Nested `items` (`id`,
  `label`, `icon`, `children`, `badge`, `modified`, `favourite`), `v-model:expanded` (array or Set)
  and `v-model:selected`. One tab stop; arrows, Home / End, Enter / Space, `*` and type-ahead. Only
  expanded branches are rendered. Emits `select` and `toggle`. Slot `#actions` shows controls for
  the hovered or focused row beside the tree, outside every treeitem; slot `#marker` adds markers to
  a row's name. All texts are props with English defaults.
- `GTSplitPane`: two panes with a draggable divider (`role="separator"`), side by side or one above
  the other. `v-model:size` in percent or pixels with limits for both panes, keyboard steps, Home /
  End, Enter to collapse and restore (`collapsible`, `v-model:collapsed`), double-click to reset,
  pointer capture for mouse, touch and pen, `persistKey` for localStorage (read after mount, SSR
  safe) and optional stacking below a width (`stackBelow`).
- `GTNavLink`: its chevron is now a shared internal component; no visible change.
- Design system: plain CSS for `.tree-view` and `.split-pane`.
- Nuxt: the new components are auto-imported.
- MCP: republished so the catalog includes the new components.
