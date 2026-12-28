---
'@grundtone/vue': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

- `GTDateInput`, `GTDatePicker` and `GTSlider` have `name`, so a form sends their value.
- `GTToggle` with `name` now sends `on` with a form while it is on, as a checkbox does. Before,
  `name` sent nothing.
- `GTCheckbox` has `errorText` and `required`, and `GTToggle` has `helpText` and `errorText`.
