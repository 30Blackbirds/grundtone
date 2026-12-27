---
'@grundtone/core': patch
'@grundtone/mcp': patch
---

The description of `prefix` in `defineGrundtoneConfig` now says what it does: it changes the class
names components write, but the built CSS only has `gt-`. To rename components, use the `prefix`
option of the Nuxt module.
