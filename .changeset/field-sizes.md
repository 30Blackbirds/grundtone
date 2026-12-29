---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

`GTTextarea`, `GTOtpInput` and `GTDatePicker` have `size`: `sm`, `md` or `lg`, as the other fields.
The classes are `.textarea--sm`, `.textarea--lg`, `.otp-input--sm` and `.otp-input--lg`. The
optional text of `GTSelect` looks as that of `GTInput`.

Fixed: a space was missing between the label and the optional text of `GTInput` and `GTSelect`.
