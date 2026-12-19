---
'@grundtone/core': minor
'@grundtone/design-system': minor
'@grundtone/vue': minor
'@grundtone/react-native': minor
'@grundtone/mcp': patch
---

Card window variant and the tokens behind it:

- Core: new border width scale `borderWidth` (`thin` 1px, `medium` 2px, `thick` 4px,
  `defaultBorderWidth`) and a `hard` shadow (offset, no blur) in `defaultShadowDefinitions`.
  `ShadowLayer` takes an optional `colorToken`, so a shadow can be drawn in a semantic colour that
  follows light and dark. `createTheme()` now also accepts `borderWidth` and `shadowDefinitions`
  overrides per mode; `theme.shadows` is derived from the merged definitions. `Theme.borderWidth`
  and `ThemeShadows.hard` are optional, so hand-built theme objects still type-check.
- Design system: CSS custom properties `--border-width-thin|medium|thick` and `--shadow-hard`, the
  SCSS function `border-width()`, the `shadow-hard` utility, and `.card--window` with
  `.card__titlebar` / `.card__titlebar-actions`.
- Vue: `GTCard` `variant="window"` renders a title bar (the `title` as its heading, plus a
  `titlebar` slot for controls such as a close button), a solid border, a hard offset shadow and the
  theme radius, using tokens only. `applyThemeToDOM()` sets the border width properties.
- Vue: `GTButton` `as` is typed `string | Component`, so `:as="RouterLink"` needs no cast. Only a
  native `<button>` gets the `disabled` attribute (an `<a>` no longer renders `disabled="false"`). A
  disabled non-button renders `aria-disabled="true"`, drops `href` and `to`, takes `tabindex="-1"`
  and blocks click, Enter and Space; a disabled component renders as a plain `<a>`.
- React Native: `shadowToRN(layers, colors)` resolves colour-token layers; new `borderWidthsToRN()`.
- MCP: republished so the catalog describes the new card variant.
