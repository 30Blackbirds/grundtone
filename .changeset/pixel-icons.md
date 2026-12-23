---
'@grundtone/icons': minor
'@grundtone/mcp': patch
---

A second look for every icon, and 29 new icons:

- `pixelIconRegistry`: all icons as pixel drawings on a 16 by 16 grid, like the icons of early
  desktop computers, under the same names as `iconRegistry`. Provide it instead of `iconRegistry`
  and every `GTIcon` follows, in Vue, Nuxt and React Native. `iconRegistry` stays the default and
  its existing icons are unchanged.
- New icons in both looks: `amplifier`, `arrow-down`, `arrow-up`, `bell`, `bookmark`, `camera`,
  `clock`, `code`, `door`, `drum`, `filter`, `guitar`, `headphones`, `heart`, `layers`, `map-pin`,
  `mic`, `monitor`, `music`, `parking`, `plug`, `receipt`, `redo`, `smartphone`, `speaker`,
  `tablet`, `undo`, `video`, `wifi`.
- MCP: the icon search knows the new names and mentions both registries.
