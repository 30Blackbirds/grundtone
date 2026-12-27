---
'@grundtone/vue': patch
'@grundtone/mcp': patch
---

`GTRichText` gets its editor when `readonly` is turned off after the first render, and lets go of it
when `readonly` is turned on.
