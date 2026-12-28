---
'@grundtone/vue': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

Every field with `required` has a star after its label. Until now only `GTSelect`, `GTAutocomplete`
and `GTCheckboxGroup` had one. New in `GTInput`, `GTTextarea`, `GTPasswordInput`, `GTDateInput`,
`GTDatePicker`, `GTOtpInput`, `GTFileUpload`, `GTTagInput`, `GTRadioGroup`, `GTCheckbox` and
`GTAddressInput`.

If you write a star in the label yourself, remove it. To have no stars in a form, hide
`.gt-input-label__required`.
