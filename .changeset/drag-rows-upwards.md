---
'@grundtone/vue': patch
---

Rows in `GTSortableList` and in a `GTTable` with `reorderable` can now be dragged upwards. The
browser took the pointer from the grip as soon as its row moved, which cancelled the drag. Escape
while dragging now also works after the row has moved, and no longer closes a dialog around the
list.

`GTTabs` no longer emits `update:modelValue` when the active tab is clicked again. It did so without
asking `beforeChange`.
