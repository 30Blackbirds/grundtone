---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

`GTTable` has `reorderable`: rows are put in order by dragging their grip, with Alt+Up / Alt+Down on
it, or with Move up / Move down buttons. Bind `v-model:rows` to take the new order. It works
together with selection, cell editing and stacked rows.
