---
'@grundtone/vue': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

- `GTFileUpload` with `uploads` no longer shows a chosen file twice. `uploads` replaces its own file
  list, and `change` carries only the files just chosen, so an app that uploads them on `change`
  does not send the earlier ones again. Without `uploads`, `change` still carries every listed file.
- `GTFileUpload` no longer emits `change` when every chosen file was refused for its size.
- The title of `GTDetails`, "show all" in `GTAccordion` and the `link` button keep their colour on
  hover and show it with the underline. They turned to `primary-dark`, which is too dark to read in
  some dark themes. The same goes for `.details__summary` and `.accordion__toggle-all`.
