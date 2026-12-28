---
'@grundtone/vue': minor
'@grundtone/nuxt': patch
'@grundtone/mcp': patch
---

Attributes that are not props now reach the control in `GTInput`, `GTSelect`, `GTPasswordInput`,
`GTAutocomplete`, `GTAddressInput` and `GTCheckbox`, as they do in `GTTextarea`. Before, `pattern`,
`minlength`, `form`, `autofocus`, `aria-*` and the like landed on the element around the field,
where they did nothing. `class`, `style`, `hidden`, `inert`, `data-*` and listeners stay where they
were.

An attribute that had no effect before has one now, and tests that look for it on the outer element
must look at the control.
