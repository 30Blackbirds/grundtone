---
'@grundtone/vue': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

Add `GTItemPicker`: choose one item, or several in order, by searching for it. What is chosen is
shown as a row with Change and a cross, and the search opens in the field. Slots `item`,
`suggestion`, `note` and `panel`.

`GTAutocomplete`: `autoHighlight` makes the first suggestion active at once, so that Enter chooses
it. An arrow key opens a list again that Escape closed. Enter and the arrow keys are left to an
input method while it is in use.
