---
'@grundtone/core': minor
'@grundtone/vue': minor
'@grundtone/nuxt': patch
'@grundtone/mcp': patch
---

`GrundtoneThemeProvider` applies every token group of its `theme`: radius, typography, spacing,
border widths, shadows, transitions and z-index, not only colours. The others were dropped without a
warning. Check your theme if it has such groups: they take effect now.

- A single set of overrides, without `light` and `dark`, applies to both modes. Its `colors` still
  apply to light mode only.
- `createTheme()` accepts `zIndex`, and `ThemeConfig` accepts partial groups such as
  `{ radius: { lg: '0' } }`.
