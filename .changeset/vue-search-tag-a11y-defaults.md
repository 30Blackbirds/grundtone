---
'@grundtone/vue': minor
'@grundtone/design-system': patch
---

**Visible change: the built-in texts are English.** Every default that was Danish now reads in
English, among them the `GTSearchField` placeholder (`Search…`), the `GTSelect` placeholder
(`Select…`), the `GTTextarea` counter, `GTPagination` (`1–25 of 240`), the `GTErrorPage` copy and
the labels of dialogs, date fields, tables and file upload. A Danish app passes its own texts
through the props. The `locale` defaults (`GTDatePicker`, `GTFileUpload`) and the arrow key names of
`GTKbd` are unchanged.

Texts that were fixed are now props: `GTTextarea` `counterText`, `overLimitText`; `GTAutocomplete`
`loadingText`; `GTAddressInput` `noResultsText`; `GTCodeBlock` `copyText`, `copiedText`;
`GTRichText` `labels` (toolbar buttons and link editor).

Accessibility fixes:

- `GTSearchField`: with `suggestions` the input is a `combobox` that points at its list and the
  highlighted option; without them it is a plain search input with no ARIA list attributes.
- `GTTag`: a tag given `selected` is a toggle button with `aria-pressed` instead of `role="option"`.
  A tag without `selected` no longer has a role or `aria-selected`. Enter on the remove button now
  removes the tag instead of clicking it. Styles or tests that select `[aria-selected]` on a tag
  need `[aria-pressed]`.
- `.tag` in `@grundtone/design-system` can be put on a `<button>`.
