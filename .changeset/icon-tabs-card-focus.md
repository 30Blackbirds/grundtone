---
'@grundtone/vue': minor
'@grundtone/utils': minor
'@grundtone/icons': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

- `GTTabs`: `icon-only` shows the icons alone, with the label as a tooltip and as the accessible
  name. `list-position="end"` puts a vertical list after the panel
- `GTCard`: `heading-level` for the title, and `title-note` for quiet text after it in a window
- `GTIconButton`: a pressed look while `aria-pressed` is true
- `GTModal`, `GTDrawer` and the other dialogs leave focus on a field that your own code gave it as
  they opened. It went to the first control a frame later, and what was typed was lost
- `GTTooltip`: `decorative`, for one that only repeats a name
- `createFocusTrap`: `keepFocus`
- New icon `files`, in the line and the pixel set
