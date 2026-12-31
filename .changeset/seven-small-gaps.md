---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

- `GTCodeBlock` emits `copied` and `failed`. A long label wraps instead of pushing the copy button
  out, and the code scrolls when the block has a height
- `GTCard` has an `icon` slot before the title (`.card__heading` and `.card__icon`)
- `GTStepper` has `expanded`: all steps open under each other, each with a mark for done and a
  `step` slot (`.stepper--expanded`)
- `GTTabs` has `fit`, segments only as wide as their text (`.tabs--fit`), and a `controls` slot
  beside the list that goes under it when there is no room
- `GTTable` has `fitLabels`: the labels of stacked rows are as wide as the longest of them
  (`.table-wrapper--fit-labels`)
- `GTAvatar` has `unknown`: a question mark in a dashed frame (`.avatar--unknown`)
