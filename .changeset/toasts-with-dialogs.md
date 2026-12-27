---
'@grundtone/vue': minor
'@grundtone/utils': minor
'@grundtone/mcp': patch
---

With a `GTModal` or modal `GTDrawer` open, Tab also reaches the buttons in toasts. A toast that goes
away with focus in it hands focus back to where it came from. `createFocusTrap` takes `also`,
elements outside the container that Tab goes through too.
