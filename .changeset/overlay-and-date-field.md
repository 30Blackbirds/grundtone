---
'@grundtone/vue': patch
'@grundtone/utils': patch
'@grundtone/nuxt': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

Fixes in overlays and date fields:

- `GTDrawer` that is already open when it mounts now takes focus and locks the page.
- With several overlays open, the page stays locked until the last one is closed, in any order.
- Escape closes one layer per press: the list, calendar, tooltip or drawer first, then the modal
  around it.
- `GTDateInput` emits `focus` and `blur`, so `useDateField` validates when the field is left.
- The Nuxt module also auto-imports `date`, `datePast`, `dateFuture`, `password`, `passwordStrength`
  and `otp`.
- The plain JS `Modal` no longer clears the page's own `overflow` when it is destroyed, and lets go
  of its triggers.

The docs now bind the `handlers` of `useField` and `useDateField` with `v-bind`. With `v-on`, as
they said before, nothing was validated.
