---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/utils': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': minor
---

Layout primitives, a pager and small helpers:

- `GTPagination`: range text ("1–25 af 240", Danish defaults, overridable text and aria props),
  previous / next buttons that disable at the ends, and an optional page-number list with ellipses
  (`showPages`). `page` is a 1-based `v-model`; `paginationItems` is exported for custom lists.
- `GTStack`, `GTCluster` and `GTPageHeader`: a column and a wrapping row with a token gap (cluster
  also `align` and `justify`), and a title with actions that wrap on narrow screens.
- Design system: plain CSS for `.pagination`, `.stack`, `.cluster` and `.page-header`.
- `slugify(label, sep = '-')` in `@grundtone/utils`: lowercases, spells `æ`/`ø`/`å` as
  `ae`/`oe`/`aa`, strips other diacritics and collapses everything else into the separator.
- `downloadBlob(blob, filename)` in `@grundtone/utils` and `useDownload()` in `@grundtone/vue`: save
  a Blob through a temporary anchor, revoke the object URL afterwards, do nothing during SSR.
- Nuxt: the new components and composable are auto-imported.
- MCP: `grundtone_list_tokens` now lists every token group generated from the same SCSS defaults as
  the CSS custom properties (colors, space, radius, shadow, z-index, duration, easing, font family,
  size, weight and line height, border width), with the CSS variable prefix for each.
