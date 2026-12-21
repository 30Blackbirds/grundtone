---
'@grundtone/design-system': minor
'@grundtone/vue': minor
'@grundtone/nuxt': minor
---

Theme options for windowed apps. Nothing changes unless you set them.

- `data-theme="dark"` or `"light"` on `<html>` now switches every colour token.
- New optional tokens: `--desk-dot-gap`, `--desk-dot-size`, `--titlebar-stripe-width`,
  `--titlebar-gap-width`, `--titlebar-stripe-offset`, `--titlebar-height`, `--rise-distance` and
  `--rise-duration`.
- GTModal: `closePosition` and `titleAlign` for the window variant, and `transition="rise"`.
- GTConfirmDialog takes the same `variant`, `transition`, `closePosition` and `titleAlign`.
- `provideDialogDefaults()`, `GT_DIALOG_DEFAULTS_KEY` and the Nuxt `dialogDefaults` option set the
  look of every dialog in one place.
