---
'@grundtone/vue': minor
'@grundtone/mcp': patch
---

`GTSelect`, `GTAutocomplete`, `GTAddressInput`, `GTCheckbox`, `GTCheckboxGroup`, `GTRadioGroup`,
`GTToggle`, `GTOtpInput` and `GTDatePicker` send `focus` and `blur`, so `useField` can validate them
when they are left. A field with several parts sends each once, not between its parts.

`GTPasswordInput` no longer sends `blur` in Safari when the password is shown or hidden.
`GTDatePicker` moves focus to its calendar button after a day is chosen; before, focus was lost.
