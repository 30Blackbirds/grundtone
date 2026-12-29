---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/utils': minor
'@grundtone/mcp': patch
---

- `GTAutocomplete` has a `suggestion` slot for what a row shows, as `GTTextarea` has.
- `--gt-autocomplete-bar` sets the width of the bar on the active suggestion.
- An `aria-invalid` on a field is kept when the field has no error of its own.
- An outlined badge takes the text colour around it, so it can be read on a selected row.
- A dialog or drawer whose first control is a text field focuses it at once, so nothing written is
  lost.
- `getFocusable` in `@grundtone/utils` finds what takes focus in an element.
