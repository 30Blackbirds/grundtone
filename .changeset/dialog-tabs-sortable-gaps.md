---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

- The dialog defaults can carry `closeLabel`, so a translated app names the close button of every
  dialog once.
- `GTTabs` has `beforeChange`, asked before another tab is chosen. Return `false`, or a promise of
  it, to stay, for example while a dialog asks about unsaved changes.
- `GTSortableList` has `selected`, which marks a row, and `hideMoves`, which leaves out the Move up
  and Move down buttons. The grip and its keys keep working.
