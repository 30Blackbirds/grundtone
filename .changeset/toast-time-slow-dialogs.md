---
'@grundtone/vue': patch
'@grundtone/nuxt': patch
'@grundtone/design-system': patch
'@grundtone/mcp': patch
---

- A toast keeps its time in an app that switches off all animations, for example with
  `* { animation-duration: 1ms !important }` for reduced motion. It went away at once, or never.
- An impatient click on a button that works for a while before it closes a dialog no longer reaches
  the page when the dialog closes.
