---
'@grundtone/vue': patch
'@grundtone/design-system': patch
'@grundtone/core': patch
---

Visual fixes and clean-up:

- `GTFileUpload` and `.file-upload`: the browse link keeps the text colour and the underline carries
  the primary colour, so it no longer depends on primary passing 4.5:1 on `--color-surface-alt`.
- `GTMediaTile` and `.media-tile`: the selected ring is drawn over the preview, so it shows all the
  way round on light and dark images. The check mark gets a surface ring. No layout shift.
- `GTPagination` and `.pagination`: a disabled button is dimmed with opacity, like `GTButton`,
  instead of `--color-text-tertiary`, which looked enabled in dark mode.
- `@grundtone/core`: removes the unused copy of the icon registry and its generator. Icons live in
  `@grundtone/icons`; the `IconDefinition` and `IconRegistry` types are unchanged.
