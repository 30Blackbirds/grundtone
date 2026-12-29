---
'@grundtone/vue': minor
'@grundtone/mcp': patch
---

Attributes that are not props now reach the control in `GTSearchField`, `GTSlider` and `GTToggle`,
as in the other fields.

- `autofocus`, `title`, `aria-describedby` and the like go to the input, the thumb or the switch.
  `class`, `style`, `hidden`, `inert`, `data-*` and listeners stay on the element around it.
- `GTSearchField`: `name` and `maxlength` work. `action`, `method`, `role`, `aria-label` and
  `aria-labelledby` stay on the form.
- `GTSlider`: `aria-label` names the thumb, and both thumbs with `range`. `id` stays on the frame.
  `form` works.
- `GTToggle`: `aria-label` names the switch. `form` and `value` reach what is sent.
