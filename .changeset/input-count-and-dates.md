---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

- `GTInput` counts characters with `maxChars`, `counterText` and `overLimitText`, as `GTTextarea`
  does. The design system has `.input-count` for it.
- `GTInput` takes a date and a time in one field with `type="datetime-local"`, and also `date` and
  `time`.
- `min`, `max` and `step` are props of `GTInput`.
