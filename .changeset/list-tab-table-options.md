---
'@grundtone/vue': minor
'@grundtone/mcp': patch
---

`GTSortableList` and `GTTable` with `reorderable`:

- `move(from, to)` moves a row from outside, such as from a menu in the row. It emits, reads the new
  position out and keeps focus on the menu.
- `arrowKeys`: Up and Down move the row from its grip without Alt too.

`GTSortableList`: `hideDisabled` leaves out the grips and move buttons of a disabled list. When the
items are replaced by another set, the two sets no longer show together for a moment.

`GTTabs`: the new slot `after-list` goes right after the tab list, for example for a button that
adds a tab. The label of a tab has an element of its own, `gt-tabs__label`, which can be cut with an
ellipsis.

`GTTable`: `labelHidden` on a column keeps its header for screen readers only.
