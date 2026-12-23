---
'@grundtone/vue': minor
'@grundtone/utils': minor
'@grundtone/react-native': minor
'@grundtone/design-system': patch
---

**Visible change: all built-in default texts are English.**

**Migration:** an app that relied on the Danish defaults now has to pass Danish texts itself. Every
text below is a prop (or a function argument), each docs page shows a Danish example, and the "Texts
and languages" guide collects them. For dates set `locale="da"` on `GTDatePicker`, for file sizes
`locale="da-DK"` on `GTFileUpload`, and for Danish sorting `locale="da"` on `GTTable`.

Changed defaults in `@grundtone/vue` (the new English default is shown):

- Locales: `GTDatePicker` `locale` `en` (was `da`), so month and weekday names are English.
  `GTFileUpload` `locale` `en` (was `da-DK`), so sizes read `1.5 MB`. `GTTable` sorts text columns
  in `en` (was fixed to `da`, where `Aa` sorts after `Z`); set the new `locale` prop.
- `GTAddressInput`: `Enter an address…`, `No addresses found`. `GTAutocomplete`: `No results`,
  `Searching…`.
- `GTAnchorLinks`: `On this page`, `Table of contents`. `GTAppShell`: `Main navigation`,
  `Skip to content`. `GTBackToTop`: `Back to top`. `GTMenuBar`: `Menu bar`.
- `GTCarousel`: `Carousel`, `Previous slide`, `Next slide`, `Go to slide N`.
- `GTCheckboxGroup`: `at least one must be selected`. `GTCheckList`: `Can`, `Cannot`.
- `GTCodeBlock`: `Copy code`, `Copied`, `Copy`, `Copied!`.
- `GTCommandPalette`: `Commands`, `Search for a command`, `Type to search …`, `No results`,
  `Loading …`, `Something went wrong. Try again.`, `to move`, `to select`, `to close`, `Close`.
- `GTConfirmDialog`: `Confirm`, `Cancel`. `GTModal`, `GTToast`: `Close`. `GTCookieMessage`:
  `Cookie message`, `Accept`, `Close`.
- `GTDateInput`: `Day`, `Month`, `Year`. `GTDatePicker`: `DD/MM/YYYY`, `Previous month`,
  `Next month`, `Open calendar`, `Close calendar`.
- `GTErrorPage`: all titles and descriptions, `Error N`, `Go to the front page`.
- `GTFileUpload`: `Drag files here or`, `click to browse`, `Max N`, `X is too large (max N)`,
  `Uploading X`, `Done`, `Retry`, `Remove X`, accept words `Images`, `All files`.
- `GTFocusPoint`: `Focal point`, its hint and value texts. `GTFolderList`: `All files`, `N files`,
  `Folders`. `GTMediaGrid`: `Files`.
- `GTNavLink`: `new activity`, `Submenu`. `GTOverflowMenu`: `More options`, `new activity`.
- `GTPagination`: `Pagination`, `of`, `Previous`, `Next`, `Page {page}`. `GTStepper`:
  `Step {current} of {total}`.
- `GTPasswordInput`: `Show`, `Hide`. `GTSelect`: `Select…`. `GTSpinner`: `Loading…`.
- `GTRichText`: toolbar and link editor texts.
- `GTSearchField`: `Search…`, `Search`, `No results`.
- `GTStatusLamp`: `Warning`, `Error`, `Idle`, `Busy`, `Scheduled`. `GTTag`: `Remove X`.
- `GTTable`: `Select all rows`, `Select row N`, `Loading…`, `Press Enter to edit`,
  `Edit {column}, row N`.
- `GTTextarea`: `N characters remaining`, `N characters over the limit`.

Changed defaults in `@grundtone/utils`:

- `getMonthNames` and `getWeekdayNames` default to `en` (was `da`), and an unknown language reads in
  English (was Danish). `da-DK` now reads in Danish.
- Key names: `Up arrow`, `Down arrow`, `Left arrow`, `Right arrow`, `Space` (also the visible symbol
  of the space key). Seen in `GTKbd` and `GTCommandPalette`; override with `keyNames`.
- `formatAccept`: `Images`, `Video`, `Audio`, `Text`, `All files`.
- Unchanged: `formatDate`, `formatCurrency` and `formatBytes` still default to Danish formats.

Changed defaults in `@grundtone/react-native`:

- `GTAccordion`: `Show all`, `Hide all`. `GTAddressInput`: `Enter an address…`,
  `No addresses found`. `GTAutocomplete`: `No results`, `Searching…`.
- `GTBackLink`: `Back`. `GTBackToTop`: `Back to top`.
- `GTDatePicker`: `locale` `en`, `DD/MM/YYYY`, `Previous month`, `Next month`.
- `GTModal`, `GTToast`: `Close`. `GTOverflowMenu`: `More options`. `GTSpinner`: `Loading…`.
- `GTSearchField`: `Search…`, `Search`. `GTStepper`: `completed`, `error`.
- `GTTag`: `Remove X`. `GTTextarea`: `N characters remaining`, `N characters over the limit`.

Texts that were fixed are now props. Vue: `GTTextarea` `counterText`, `overLimitText`;
`GTAutocomplete` `loadingText`; `GTAddressInput` `noResultsText`; `GTCodeBlock` `copyText`,
`copiedText`; `GTRichText` `labels`; `GTTable` `locale`. React Native: `closeLabel`, `buttonLabel`,
`completedLabel`, `errorLabel`, `removeLabel`, `counterText`, `overLimitText`, `loadingText`,
`noResultsText`, `previousMonthLabel`, `nextMonthLabel`, `accessibilityLabel` on `GTBackLink` and
`GTBackToTop`.

Accessibility fixes:

- `GTSearchField`: with `suggestions` the input is a `combobox` that points at its list and the
  highlighted option; without them it is a plain search input with no ARIA list attributes.
- `GTTag`: a tag given `selected` is a toggle button with `aria-pressed` instead of `role="option"`.
  A tag without `selected` no longer has a role or `aria-selected`. Enter on the remove button now
  removes the tag instead of clicking it. Styles or tests that select `[aria-selected]` on a tag
  need `[aria-pressed]`.
- `.tag` in `@grundtone/design-system` can be put on a `<button>`.
