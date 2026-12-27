---
'@grundtone/vue': patch
'@grundtone/mcp': patch
---

`GTModal`, `GTConfirmDialog`, `GTDrawer` and `GTCommandPalette`: a double-click on a button that
closes them no longer also clicks what lies under it on the page.

`GTOverflowMenu` opens above its trigger when the panel it scrolls in ends before the menu does, and
no longer opens up past the top of such a panel.
