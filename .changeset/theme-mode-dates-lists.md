---
'@grundtone/nuxt': minor
'@grundtone/vue': minor
'@grundtone/utils': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

Theme choice in Nuxt, dates with time, lists without markers and two form and menu fixes:

- Nuxt: `useThemeMode()` is a writable ref with `'system'`, `'light'` or `'dark'`. The choice is
  kept in a cookie, so the server renders `data-theme` at once. Module option `themeMode` sets the
  `default`, the `cookieName` and an optional `inlineScript` for prerendered pages. The `theme`
  option follows the choice. The type declarations of the module's runtime files are no longer
  empty.
- `GTOverflowMenu`: `triggerDot` also shows the dot on the closed trigger while any item has one.
- `formatDate`: options `locale` and `time`. The defaults are unchanged.
- `list-none` utility: a list without markers, indent and item margin. `GTStack` and `GTCluster`
  (and `.stack`, `.cluster`) do the same as `ul` or `ol`, and the components add `role="list"`. The
  `unstyled-list` mixin takes `$reset-items`.
- `GTCheckbox`, `GTCheckboxGroup`, `GTRadioGroup` and `.choice`: the native input now lies on the
  indicator instead of having no size, so browser tests and touch screen readers can reach it. The
  look is unchanged.
- MCP: republished so the catalog includes the new prop.
