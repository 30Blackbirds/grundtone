---
'@grundtone/core': patch
'@grundtone/design-system': patch
'@grundtone/vue': patch
'@grundtone/react-native': patch
'@grundtone/email': patch
'@grundtone/mcp': patch
---

The default colours are easier to see, in light and dark mode. The names do not change, and a theme
that sets its own values keeps them.

- `borderMedium`, the edge of inputs, checkboxes, toggles and menus, is at least 3:1 against every
  surface: `#838a91` in light mode and `#777777` in dark mode. It was 1.32–2.32:1.
- `borderStrong` follows, so it is still the stronger of the two: `#6c757d` and `#8c8c8c`.
- `focusRing` is at least 3:1 against every surface. It was about 1.5:1. The ring around a field
  with an error is stronger too.
- `textSecondary` (`#5f676e`), `error` (`#c92a3a`) and `textPlaceholder` (`#6b6b6b`, dark `#949494`)
  are at least 4.5:1 against every surface.
- The placeholder in GTInput, GTTextarea, GTSearchField and GTSelect, and in the matching CSS
  classes, uses `textPlaceholder` at full strength. It was faded, and an empty GTSelect faded its
  border too.
- GTSearchField: the "no results" line uses the secondary text colour instead of faded text.
- GTAlert: text in the footer is no longer faded to 30 %. Only the line above it is.
