---
'@grundtone/vue': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

Three fixes. `GTOverflowMenu` keeps the side `align` asks for when there is room, and changes side
when the window or a scrolling panel would cut it off. `GTSearchField` fits containers narrower than
27 characters. A click while a `GTModal` or `GTDrawer` closes reaches the page under it.
