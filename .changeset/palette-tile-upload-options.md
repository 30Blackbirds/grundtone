---
'@grundtone/vue': minor
'@grundtone/utils': minor
---

Small options and fixes:

- `GTCommandPalette`: `searchIcon` adds a leading search icon; `keyNames` sets the screen-reader
  names of the footer keys (default stays Danish). The `footer` slot is covered by a type test.
- `GTMediaTile` and `GTMediaGrid` items: `focus` (`{ x, y }`, 0..1) and `objectPosition` position
  the cropped preview image. Default unchanged.
- `GTFileUpload`: `dropText`, `browseText`, `maxSizeLabel`, `tooLargeMessage` and a `drop-text` slot
  replace the hard-coded texts, and `locale` sets the number format of file sizes; defaults
  unchanged.
- `GTPageHeader` renders no heading element when there is neither a `title` nor a `title` slot.
- `slugify` also spells out letters that Unicode does not decompose (`ß` → `ss`, `ł`, `đ`, `œ`, `ı`,
  `þ`, `ð` and others), so "Straße" gives `strasse`.
- `debounce` returns a function with `cancel()`. `useDebouncedRef`, `GTSearchField` and
  `useDawaAutocomplete` drop pending calls when they are disposed or unmounted.
