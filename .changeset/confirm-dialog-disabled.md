---
'@grundtone/vue': minor
'@grundtone/mcp': patch
---

`GTConfirmDialog` has `confirmDisabled`, which keeps the confirm button disabled until the parent
allows it, for example until a name is typed in the default slot. Cancel, Escape and close keep
working. `initialFocus` puts the focus in a field when the dialog opens, as on `GTModal`.
