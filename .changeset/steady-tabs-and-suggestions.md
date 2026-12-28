---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': patch
'@grundtone/mcp': patch
---

Fixes in tabs, suggestions, dialogs and required labels.

- `GTTabs`: the old panel is gone at once and no longer pushes the page down while the new one
  slides in.
- `GTTextarea`: the suggestions open above the text when there is no room below, and are never
  higher than the room there is. The active option follows the mouse, and has a bar in the primary
  colour, also in `GTAutocomplete`.
- `GTModal`, `GTConfirmDialog` and `GTCommandPalette`: a text field in `initialFocus` has the focus
  at once, so nothing written is lost. The key press that opened the dialog does not end up in it.
- The star of a required label is drawn by the style. The text of the label is now "Name" and not
  "Name \*": tests that look for the star have to look for the label alone. A field of your own gets
  the star with an empty `gt-input-label__required` (`input-label__required` without Vue).
