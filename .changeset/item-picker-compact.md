---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': patch
'@grundtone/mcp': patch
---

GTItemPicker on one line, and a search that takes care of itself.

- `GTItemPicker`: `find`, an async function in place of `suggestions` and `loading`. The field waits
  for a pause in the typing, drops late answers, says when there are more, and offers to try again
  after an error
- `GTItemPicker`: `compact` keeps the search box in view, with the chosen one in it, or several as
  tags above it. `mark-match` marks what was searched for
- `GTItemPicker`: the slots `remove` for the cross and `actions` for all the buttons on a row, and
  `failed` when you search on your own
- `GTAutocomplete`: `clearable`, `mark`, `failed` with a button that tries again, and the slots
  `clear` and `foot`
