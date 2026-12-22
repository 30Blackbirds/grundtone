---
'@grundtone/icons': minor
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': minor
'@grundtone/utils': minor
'@grundtone/mcp': patch
---

- Icons: `trash`, `refresh`, `link`, `maximize`, `minimize`, `pencil`, `play`, `download`,
  `remove-formatting` and `graduation-cap`.
- GTFileUpload: `retryable: false` on an entry in `uploads` leaves out the retry button. When a
  focused retry button disappears, focus moves to the row of that upload.
- GTFileUpload writes the accepted types as `PNG, JPEG, PDF` instead of the raw `accept` value. The
  new `acceptLabel` prop replaces the text. `@grundtone/utils` has the helper, `formatAccept`.
- GTCommandPalette follows the dialog defaults (`provideDialogDefaults`, Nuxt `dialogDefaults`), and
  takes `transition`, `closePosition` and `titleAlign`. Its own props win.
- GTModal, GTConfirmDialog and GTCommandPalette: `closeIcon="box"` draws the close button of the
  window variant as an empty square box. `--titlebar-close-size` sets its size. It is also a dialog
  default.
- The close button of a modal is now at least 24 by 24 px.
- GTStatusLamp: new state `scheduled`, a hollow lamp with a dot in the middle.
