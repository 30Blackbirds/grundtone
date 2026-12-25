---
'@grundtone/vue': patch
'@grundtone/utils': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

Escape closes a modal after a click inside it. A click on text in `GTModal` or `GTCommandPalette`,
or on a button in Safari, moved focus to the page behind the dialog, and Escape and Tab stopped
working there. The dialog now keeps the focus.

`createFocusTrap` and the modal behaviour of `@grundtone/design-system` also bring focus back when
Safari passes over the buttons and Tab leaves the dialog, and they hold focus in a dialog that has
nothing to focus.
