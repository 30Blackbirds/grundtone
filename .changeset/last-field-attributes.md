---
'@grundtone/vue': minor
'@grundtone/mcp': patch
---

Attributes that are not props now reach the control in `GTFileUpload`, `GTTagInput` and
`GTDatePicker`, as in the other fields.

- `aria-label`, `aria-describedby`, `title`, `autofocus` and the like go to the input. `class`,
  `style`, `hidden`, `inert`, `data-*` and listeners stay on the element around it.
- `GTFileUpload`: `capture` opens the camera on a phone.
- `GTTagInput`: `maxlength`, `inputmode` and `autocapitalize` work. An `aria-label` also names the
  list of values and the suggestions.
- `GTTagInput` and `GTDatePicker`: `form` reaches what is sent.
