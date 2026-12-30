---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

- `GTAutocomplete`, and `GTItemPicker` with `compact`: "No results" and "Searching…" are read out,
  and no longer inside an empty list. A click opens a closed list again. The description of the
  active suggestion has the colour of its row
- `GTItemPicker` with `compact`: `clear-label`, `aria-required` also with one chosen, everything is
  offered again after Escape, and "The first 20 of 80" leaves out what is chosen already
- `GTTable`: a `footer` slot under the rows. In stacked rows the values are left-aligned in one
  line, and a label with `labelHidden` is no longer shown
- `GTOverflowMenu`: a table, or another box that scrolls, no longer cuts the menu off
- `GTIconButton`: no pressed look when `unstyled`
- `GTInput`, `GTSelect`, `GTSearchField` and the other one-line fields in size `sm` are as high as a
  small button, 3.5px lower than before
