---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': patch
'@grundtone/mcp': patch
---

Small tabs, tabs inside tabs, and a counter that knows emojis.

- `GTTabs`: `size="sm"` and `wrap`, and variables for the frame and the fill of the `segment`
  variant. `.tabs--sm` and `.tabs--wrap` in the design system
- `GTTabs`: a variant no longer reaches tabs inside a panel. The list must be a direct child of
  `.tabs` when you write the markup yourself
- `GTTabs`: `aria-controls` is left out for a tab without a `GTTabPanel`, instead of pointing at
  nothing
- `GTInput`, `GTTextarea`: `max-chars` counts an emoji as one character, and the count is read out
  when the typing pauses
- `GTRadioGroup`: the fieldset is the `radiogroup`, so a name from outside reaches it, and it has
  `aria-required`
