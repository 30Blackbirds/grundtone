# @grundtone/utils

## 3.38.0 - 2026-12-30

### Minor Changes

- [#585](https://github.com/30Blackbirds/grundtone/pull/585)
  [`41fed59`](https://github.com/30Blackbirds/grundtone/commit/41fed59a440094d2a066d472b5c51fe4b058d26b)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTTabs`: `icon-only` shows the icons alone,
  with the label as a tooltip and as the accessible name. `list-position="end"` puts a vertical list
  after the panel
  - `GTCard`: `heading-level` for the title, and `title-note` for quiet text after it in a window
  - `GTIconButton`: a pressed look while `aria-pressed` is true
  - `GTModal`, `GTDrawer` and the other dialogs leave focus on a field that your own code gave it as
    they opened. It went to the first control a frame later, and what was typed was lost
  - `GTTooltip`: `decorative`, for one that only repeats a name
  - `createFocusTrap`: `keepFocus`
  - New icon `files`, in the line and the pixel set

## 3.32.0 - 2026-12-29

### Minor Changes

- [#565](https://github.com/30Blackbirds/grundtone/pull/565)
  [`29ac0e8`](https://github.com/30Blackbirds/grundtone/commit/29ac0e8ea61c3cb324183350e6d0c1aea42a72fe)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTAutocomplete` has a `suggestion` slot for
  what a row shows, as `GTTextarea` has.
  - `--gt-autocomplete-bar` sets the width of the bar on the active suggestion.
  - An `aria-invalid` on a field is kept when the field has no error of its own.
  - An outlined badge takes the text colour around it, so it can be read on a selected row.
  - A dialog or drawer whose first control is a text field focuses it at once, so nothing written is
    lost.
  - `getFocusable` in `@grundtone/utils` finds what takes focus in an element.

## 3.23.0 - 2026-12-27

### Minor Changes

- [#522](https://github.com/30Blackbirds/grundtone/pull/522)
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)
  Thanks [@allanasp](https://github.com/allanasp)! - With a `GTModal` or modal `GTDrawer` open, Tab
  also reaches the buttons in toasts. A toast that goes away with focus in it hands focus back to
  where it came from. `createFocusTrap` takes `also`, elements outside the container that Tab goes
  through too.

### Patch Changes

- [#521](https://github.com/30Blackbirds/grundtone/pull/521)
  [`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213)
  Thanks [@allanasp](https://github.com/allanasp)! - The package guides are correct again. The lists
  in `@grundtone/vue` name every component and composable, and the guides say that CSS classes keep
  `gt-` when you rename components.

## 3.22.0 - 2026-12-27

### Minor Changes

- [#515](https://github.com/30Blackbirds/grundtone/pull/515)
  [`8fdc1b5`](https://github.com/30Blackbirds/grundtone/commit/8fdc1b529745e0c1a9e3348485e693e5832bef49)
  Thanks [@allanasp](https://github.com/allanasp)! - `formatDate` and `formatRelativeTime` read a
  moment in the reader's own time zone by default. The default was `Europe/Copenhagen`.

  To keep Danish time for everyone, or when a server renders the date, pass
  `timeZone: 'Europe/Copenhagen'`. Bare dates such as `'2027-06-30'` are not affected.

## 3.20.0 - 2026-12-27

### Minor Changes

- [#507](https://github.com/30Blackbirds/grundtone/pull/507)
  [`9534aa7`](https://github.com/30Blackbirds/grundtone/commit/9534aa7ac9e40e94ca09b1ac47c59b2bae791b67)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTOtpInput` takes a whole code from autofill,
  and its boxes have names and `aria-invalid`. `GTInput` takes `inputmode`. `GTTagInput` tells with
  `v-model:text` what is typed or refused and not a value yet. `formatDate` and `formatRelativeTime`
  take `dateStyle`.

## 3.19.0 - 2026-12-26

### Minor Changes

- [#503](https://github.com/30Blackbirds/grundtone/pull/503)
  [`7273751`](https://github.com/30Blackbirds/grundtone/commit/72737517d4e00d1c557c7447ff20b703fcd9c364)
  Thanks [@allanasp](https://github.com/allanasp)! - `formatRelativeTime` says how long ago or how
  far ahead a moment is: "3 days ago", "in 2 hours", "now". It works in every locale without texts
  of your own, and writes the date from seven days away.

## 3.18.1 - 2026-12-26

### Patch Changes

- [#495](https://github.com/30Blackbirds/grundtone/pull/495)
  [`8bd48c4`](https://github.com/30Blackbirds/grundtone/commit/8bd48c4027bf85bdb5f68d55968aa654282390aa)
  Thanks [@allanasp](https://github.com/allanasp)! - Fixes in overlays and date fields:

  - `GTDrawer` that is already open when it mounts now takes focus and locks the page.
  - With several overlays open, the page stays locked until the last one is closed, in any order.
  - Escape closes one layer per press: the list, calendar, tooltip or drawer first, then the modal
    around it.
  - `GTDateInput` emits `focus` and `blur`, so `useDateField` validates when the field is left.
  - The Nuxt module also auto-imports `date`, `datePast`, `dateFuture`, `password`,
    `passwordStrength` and `otp`.
  - The plain JS `Modal` no longer clears the page's own `overflow` when it is destroyed, and lets
    go of its triggers.

  The docs now bind the `handlers` of `useField` and `useDateField` with `v-bind`. With `v-on`, as
  they said before, nothing was validated.

## 3.16.1 - 2026-12-25

### Patch Changes

- [#486](https://github.com/30Blackbirds/grundtone/pull/486)
  [`d6cf77a`](https://github.com/30Blackbirds/grundtone/commit/d6cf77a4ea2e528122b05b06cc9d594e345bb1bd)
  Thanks [@allanasp](https://github.com/allanasp)! - Escape closes a modal after a click inside it.
  A click on text in `GTModal` or `GTCommandPalette`, or on a button in Safari, moved focus to the
  page behind the dialog, and Escape and Tab stopped working there. The dialog now keeps the focus.

  `createFocusTrap` and the modal behaviour of `@grundtone/design-system` also bring focus back when
  Safari passes over the buttons and Tab leaves the dialog, and they hold focus in a dialog that has
  nothing to focus.

## 3.13.1 - 2026-12-25

### Patch Changes

- [#475](https://github.com/30Blackbirds/grundtone/pull/475)
  [`37b4610`](https://github.com/30Blackbirds/grundtone/commit/37b4610996fdedc874bbc51c8a77b0edfb133dae)
  Thanks [@allanasp](https://github.com/allanasp)! - Doc comments for the validators, `sleep`, the
  default theme constants, and the SCSS mixins and functions that had none, so editors and the MCP
  server can describe them. No change in behaviour or CSS.

## 3.11.0 - 2026-12-23

### Minor Changes

- [#452](https://github.com/30Blackbirds/grundtone/pull/452)
  [`a70bcad`](https://github.com/30Blackbirds/grundtone/commit/a70bcad740c159fd35e06b81c1ede327b946d1ff)
  Thanks [@allanasp](https://github.com/allanasp)! - Stores that work in any framework, and one
  import path per area of `@grundtone/utils`:

  - `createStore` and `derive`: a value with `get`, `subscribe` and `dispose` (and `set`). A store
    listens to its source only while it has subscribers, and is safe on the server.
  - `listen`, `isClient` and `isReactNative`.
  - Subpaths such as `@grundtone/utils/format`. The package root still has everything. The package
    now has an `exports` map, so files inside `dist` can no longer be imported directly.
  - `@grundtone/utils` no longer depends on `@grundtone/core`, which it did not use.
  - `useStore` in `@grundtone/vue` and `@grundtone/react-native` follows a store. Pass a function to
    let it create and dispose the store. Nuxt auto-imports it.

- [#446](https://github.com/30Blackbirds/grundtone/pull/446)
  [`e855bc1`](https://github.com/30Blackbirds/grundtone/commit/e855bc1a70366e66de276f0d0b58cce6a1f4387e)
  Thanks [@allanasp](https://github.com/allanasp)! - **Visible change: all built-in default texts
  are English.**

  **Migration:** an app that relied on the Danish defaults now has to pass Danish texts itself.
  Every text below is a prop (or a function argument), each docs page shows a Danish example, and
  the "Texts and languages" guide collects them. For dates set `locale="da"` on `GTDatePicker`, for
  file sizes `locale="da-DK"` on `GTFileUpload`, and for Danish sorting `locale="da"` on `GTTable`.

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

  - `getMonthNames` and `getWeekdayNames` default to `en` (was `da`), and an unknown language reads
    in English (was Danish). `da-DK` now reads in Danish.
  - Key names: `Up arrow`, `Down arrow`, `Left arrow`, `Right arrow`, `Space` (also the visible
    symbol of the space key). Seen in `GTKbd` and `GTCommandPalette`; override with `keyNames`.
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
  `copiedText`; `GTRichText` `labels`; `GTTable` `locale`. React Native: `closeLabel`,
  `buttonLabel`, `completedLabel`, `errorLabel`, `removeLabel`, `counterText`, `overLimitText`,
  `loadingText`, `noResultsText`, `previousMonthLabel`, `nextMonthLabel`, `accessibilityLabel` on
  `GTBackLink` and `GTBackToTop`.

  Accessibility fixes:

  - `GTSearchField`: with `suggestions` the input is a `combobox` that points at its list and the
    highlighted option; without them it is a plain search input with no ARIA list attributes.
  - `GTTag`: a tag given `selected` is a toggle button with `aria-pressed` instead of
    `role="option"`. A tag without `selected` no longer has a role or `aria-selected`. Enter on the
    remove button now removes the tag instead of clicking it. Styles or tests that select
    `[aria-selected]` on a tag need `[aria-pressed]`.
  - `.tag` in `@grundtone/design-system` can be put on a `<button>`.

## 3.10.0 - 2026-12-22

### Minor Changes

- [#435](https://github.com/30Blackbirds/grundtone/pull/435)
  [`e9aa6e1`](https://github.com/30Blackbirds/grundtone/commit/e9aa6e1edbf19e747ae26d9f5d5362eddd1e40ad)
  Thanks [@allanasp](https://github.com/allanasp)! - - Icons: `trash`, `refresh`, `link`,
  `maximize`, `minimize`, `pencil`, `play`, `download`, `remove-formatting` and `graduation-cap`.
  - GTFileUpload: `retryable: false` on an entry in `uploads` leaves out the retry button. When a
    focused retry button disappears, focus moves to the row of that upload.
  - GTFileUpload writes the accepted types as `PNG, JPEG, PDF` instead of the raw `accept` value.
    The new `acceptLabel` prop replaces the text. `@grundtone/utils` has the helper, `formatAccept`.
  - GTCommandPalette follows the dialog defaults (`provideDialogDefaults`, Nuxt `dialogDefaults`),
    and takes `transition`, `closePosition` and `titleAlign`. Its own props win.
  - GTModal, GTConfirmDialog and GTCommandPalette: `closeIcon="box"` draws the close button of the
    window variant as an empty square box. `--titlebar-close-size` sets its size. It is also a
    dialog default.
  - The close button of a modal is now at least 24 by 24 px.
  - GTStatusLamp: new state `scheduled`, a hollow lamp with a dot in the middle.

- [#433](https://github.com/30Blackbirds/grundtone/pull/433)
  [`93f18bb`](https://github.com/30Blackbirds/grundtone/commit/93f18bb0f2f4ac9df7199ecf2690d060420567e3)
  Thanks [@allanasp](https://github.com/allanasp)! - Theme choice in Nuxt, dates with time, lists
  without markers and two form and menu fixes:

  - Nuxt: `useThemeMode()` is a writable ref with `'system'`, `'light'` or `'dark'`. The choice is
    kept in a cookie, so the server renders `data-theme` at once. Module option `themeMode` sets the
    `default`, the `cookieName` and an optional `inlineScript` for prerendered pages. The `theme`
    option follows the choice. The type declarations of the module's runtime files are no longer
    empty.
  - `GTOverflowMenu`: `triggerDot` also shows the dot on the closed trigger while any item has one.
  - `formatDate`: options `locale` and `time`. The defaults are unchanged.
  - `list-none` utility: a list without markers, indent and item margin. `GTStack` and `GTCluster`
    (and `.stack`, `.cluster`) do the same as `ul` or `ol`, and the components add `role="list"`.
    The `unstyled-list` mixin takes `$reset-items`.
  - `GTCheckbox`, `GTCheckboxGroup`, `GTRadioGroup` and `.choice`: the native input now lies on the
    indicator instead of having no size, so browser tests and touch screen readers can reach it. The
    look is unchanged.
  - MCP: republished so the catalog includes the new prop.

## 3.9.0 - 2026-12-21

### Minor Changes

- [#420](https://github.com/30Blackbirds/grundtone/pull/420)
  [`63338ea`](https://github.com/30Blackbirds/grundtone/commit/63338ea8498d733907f659400e5f0b301e704012)
  Thanks [@allanasp](https://github.com/allanasp)! - Small options and fixes:

  - `GTCommandPalette`: `searchIcon` adds a leading search icon; `keyNames` sets the screen-reader
    names of the footer keys (default stays Danish). The `footer` slot is covered by a type test.
  - `GTMediaTile` and `GTMediaGrid` items: `focus` (`{ x, y }`, 0..1) and `objectPosition` position
    the cropped preview image. Default unchanged.
  - `GTFileUpload`: `dropText`, `browseText`, `maxSizeLabel`, `tooLargeMessage` and a `drop-text`
    slot replace the hard-coded texts, and `locale` sets the number format of file sizes; defaults
    unchanged.
  - `GTPageHeader` renders no heading element when there is neither a `title` nor a `title` slot.
  - `slugify` also spells out letters that Unicode does not decompose (`ß` → `ss`, `ł`, `đ`, `œ`,
    `ı`, `þ`, `ð` and others), so "Straße" gives `strasse`.
  - `debounce` returns a function with `cancel()`. `useDebouncedRef`, `GTSearchField` and
    `useDawaAutocomplete` drop pending calls when they are disposed or unmounted.

### Patch Changes

- Updated dependencies
  [[`f397d70`](https://github.com/30Blackbirds/grundtone/commit/f397d704c136d6bc82f12f9afdd5664e986194b3)]:
  - @grundtone/core@3.9.0

## 3.8.0 - 2026-12-21

### Minor Changes

- [#412](https://github.com/30Blackbirds/grundtone/pull/412)
  [`69c1d91`](https://github.com/30Blackbirds/grundtone/commit/69c1d91396ff2359e9b486af4ee0d71d05d9ab39)
  Thanks [@allanasp](https://github.com/allanasp)! - Layout primitives, a pager and small helpers:

  - `GTPagination`: range text ("1–25 af 240", Danish defaults, overridable text and aria props),
    previous / next buttons that disable at the ends, and an optional page-number list with ellipses
    (`showPages`). `page` is a 1-based `v-model`; `paginationItems` is exported for custom lists.
  - `GTStack`, `GTCluster` and `GTPageHeader`: a column and a wrapping row with a token gap (cluster
    also `align` and `justify`), and a title with actions that wrap on narrow screens.
  - Design system: plain CSS for `.pagination`, `.stack`, `.cluster` and `.page-header`.
  - `slugify(label, sep = '-')` in `@grundtone/utils`: lowercases, spells `æ`/`ø`/`å` as
    `ae`/`oe`/`aa`, strips other diacritics and collapses everything else into the separator.
  - `downloadBlob(blob, filename)` in `@grundtone/utils` and `useDownload()` in `@grundtone/vue`:
    save a Blob through a temporary anchor, revoke the object URL afterwards, do nothing during SSR.
  - Nuxt: the new components and composable are auto-imported.
  - MCP: `grundtone_list_tokens` now lists every token group generated from the same SCSS defaults
    as the CSS custom properties (colors, space, radius, shadow, z-index, duration, easing, font
    family, size, weight and line height, border width), with the CSS variable prefix for each.

- [#411](https://github.com/30Blackbirds/grundtone/pull/411)
  [`4cc54ab`](https://github.com/30Blackbirds/grundtone/commit/4cc54ab64b9dd27f3ff6dbe10989458cd253afbe)
  Thanks [@allanasp](https://github.com/allanasp)! - Media components:

  - `GTMediaGrid` and `GTMediaTile`: a responsive grid of file tiles as an APG listbox with 2D arrow
    keys, roving tabindex, single or multiple selection (`v-model:selected`, Shift ranges, Cmd/Ctrl
    toggles, Ctrl/Cmd+A), skeleton tiles with `aria-busy` while `loading`, `icon` and `badge` slots,
    and draggable tiles that carry `{ ids }` as JSON under `application/x-grundtone-media`
    (`MEDIA_DRAG_MIME`, with `hasMediaDragPayload` and `readMediaDragPayload` helpers).
  - `GTFocusPoint`: an image with a focal point in `0..1` coordinates (`v-model`), placed by click
    and moved with the arrow keys (0.01, Shift 0.1), cleared with Delete; one `role="slider"` with
    both axes in `aria-valuetext`.
  - `GTFolderList`: folders with "All" first, `aria-current`, counts, an `actions` slot and rows
    that accept media drops (`drop` with `{ folderId, payload }`). Built on `GTNavList` /
    `GTNavLink`.
  - `GTFileUpload`: optional `uploads` prop with a `GTMeter` progress bar per file, error text and a
    retry button (`retry` event). Without it the component renders as before.
  - `GTDropZone`: makes any region a drop target for files from the desktop, with a dashed
    `dragging` state, `accept` and `disabled`, `files` and `rejected` events. Ignores drags without
    files (such as media tiles) and counts enter/leave so children do not flicker it. The logic is
    exported as `useFileDrop`; GTFileUpload's drop area now uses it too.
  - `focusToObjectPosition(point)` and `pointFromEvent(event, rect)`: helpers next to GTFocusPoint,
    which uses them itself.
  - `GTFileUpload` sizes use `formatBytes`: one decimal below 10 and a Danish decimal comma
    (`1,5 MB`, previously `1.5 MB`; small sizes in KB now keep one decimal).
  - Utils: `formatBytes(bytes, locale?)` (1024-based, Danish decimal comma by default) and
    `fileMatchesAccept(file, accept)`.
  - `GTNavLink`: `actions` slot beside the link, `currentType` for the `aria-current` value, and
    `type="button"` when rendered as a button.
  - Design system: plain CSS for `.media-grid` / `.media-tile`, `.focus-point`, `.folder-list`, the
    upload rows, and `.nav-link__link` as a button or with `aria-current="true"`.
  - Nuxt: the new components are auto-imported.
  - MCP: republished so the catalog includes the new components.

- [#413](https://github.com/30Blackbirds/grundtone/pull/413)
  [`56f2ec4`](https://github.com/30Blackbirds/grundtone/commit/56f2ec43b367827be6d65a39e24d012134477e2b)
  Thanks [@allanasp](https://github.com/allanasp)! - Tokens and helpers for windowed, desktop-like
  app shells:

  - Core: colour tokens `desk`, `deskDot` and `titlebarStripe` (`--color-desk`, `--color-desk-dot`,
    `--color-titlebar-stripe`) with light and dark defaults, in the colour presets, `ThemeColors`,
    the generated SCSS defaults and the Rust tokens. They are optional keys of `ThemeColors`, so a
    hand-written full colour set without them still compiles; `createTheme()` fills them from the
    presets. The backdrop colour for overlays is the existing `modalBackdrop`, which GTModal already
    uses.
  - Design system: `.desk` utility and `desk` mixin (dot pattern from the two desk tokens),
    `.window-striped` and `window-titlebar($striped: true)` for a striped window title bar (the
    default title bar is unchanged), and `.animate-rise` with the `gt-rise` keyframes, built from
    the duration and easing tokens and off under `prefers-reduced-motion`.
  - Hard shadow: new tokens `--shadow-hard-x`, `--shadow-hard-y` and `--shadow-hard-color` (defaults
    `4px`, `4px`, `var(--color-border-strong)`); `--shadow-hard` is built from them, so the rendered
    shadow is unchanged. `createTheme` takes an optional `shadowHard: { x, y, color }` per mode, and
    `applyThemeToDOM` / `applyThemeTokens` write the parts. A theme can set only the colour.
    `shadowDefinitions.hard` still wins when set.
  - MCP: `grundtone_list_tokens` no longer cuts values at the first comma (`rgba(...)`,
    `cubic-bezier(...)`), and lists the hard shadow parts.
  - Utils: keyboard helpers `isApplePlatform`, `parseKeys`, `normaliseKey`, `describeKey`,
    `keyLabel`, `matchesKeys` and the new `isTypingTarget`.
  - Vue: the key helpers moved to `@grundtone/utils` and are still exported from `@grundtone/vue`;
    `useCommandPaletteShortcut` skips its shortcut while focus is in a text field unless the
    combination includes `mod`.
  - React Native: `shadowToRN` falls back to the layer colour when a colour token is not set, which
    the optional desk keys make possible in the types.

### Patch Changes

- Updated dependencies
  [[`56f2ec4`](https://github.com/30Blackbirds/grundtone/commit/56f2ec43b367827be6d65a39e24d012134477e2b)]:
  - @grundtone/core@3.8.0

## 3.7.0 - 2026-12-21

### Minor Changes

- [#406](https://github.com/30Blackbirds/grundtone/pull/406)
  [`785c03d`](https://github.com/30Blackbirds/grundtone/commit/785c03df6cfa6ad96777b07a591dfa70182f2ea5)
  Thanks [@allanasp](https://github.com/allanasp)! - Fix `isValidEmail` and `formatDate`, and add
  `toIsoDate`.

  - `isValidEmail` is now a deliberately loose client-side check. It accepts `+` tags, apostrophes
    and internationalised domains (`kim+band@example.org`, `o'neil@example.org`, `kim@blåbær.dk`)
    and still rejects whitespace, multiple `@`, empty domain labels and one-letter TLDs. The
    `email()` validator delegates to it.
  - `formatDate` formats a bare `YYYY-MM-DD` string as that calendar day in any time zone (it used
    to show the previous day west of UTC). It takes an optional `{ timeZone }` for `Date` instances
    and full ISO timestamps, defaulting to `Europe/Copenhagen`; output for those inputs no longer
    depends on the process time zone.
  - New `toIsoDate({ day, month, year })` returns `YYYY-MM-DD` for a valid date, otherwise `null`.
    `useDateField` exposes it as `isoValue`.

## 3.6.0 - 2026-12-19

### Patch Changes

- Updated dependencies
  [[`9f15bc6`](https://github.com/30Blackbirds/grundtone/commit/9f15bc622b9ff3cf602804bdf51ce15fb09e6157)]:
  - @grundtone/core@3.6.0

## 3.5.0 - 2026-12-19

### Patch Changes

- [#351](https://github.com/30Blackbirds/grundtone/pull/351)
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f)
  Thanks [@allanasp](https://github.com/allanasp)! - Update the documentation links in the package
  READMEs to the new site URL.

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.
- Updated dependencies
  [[`a94d29e`](https://github.com/30Blackbirds/grundtone/commit/a94d29ed36b8ae4e1ccc87055ea9bf40d0f19583),
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f),
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)]:
  - @grundtone/core@3.5.0

## 3.3.0 - 2026-10-22

### Patch Changes

- [#257](https://github.com/KlangHaus/grundtone/pull/257)
  [`14e10ed`](https://github.com/KlangHaus/grundtone/commit/14e10ed26e95996f1f2d3e2c06b5cf5947b36412)
  Thanks [@allanasp](https://github.com/allanasp)! - Align `@typescript-eslint/parser` on `^8.71.1`
  in all four manifests.

  The three packages were pinned at `^6.21.0` while the root was already at `^8.65.0` — two major
  lines of the same lint parser in one workspace. This is the split being closed, not just a version
  bump.

  No consumer-visible change: the dependency is a `devDependency` in each package, so nothing in the
  published tarballs changes behaviour. The changeset is here because the gate reasons at path level
  and `package.json` ships — deliberately, since comparing against the `files` field was wrong in
  the dangerous direction (`dist` is built from `src`). A patch release is the honest way past it;
  an empty changeset is the thing that gate exists to prevent.

- Updated dependencies
  [[`14e10ed`](https://github.com/KlangHaus/grundtone/commit/14e10ed26e95996f1f2d3e2c06b5cf5947b36412)]:
  - @grundtone/core@3.3.0

## 3.2.3 - 2026-09-28

### Patch Changes

- [#233](https://github.com/KlangHaus/grundtone/pull/233)
  [`137bf22`](https://github.com/KlangHaus/grundtone/commit/137bf223f9b49a69c82c04e7e6c43103d7999595)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump development dependencies
  ([#233](https://github.com/KlangHaus/grundtone/issues/233)): `@vitejs/plugin-vue` 6.0.8→6.0.9,
  `eslint` 10.10.0→10.11.0, `tsx` 4.23.13→4.23.15, `@vue/test-utils` 2.5.0→2.5.1 and the rest of the
  dev-remainder group.

  No source file changes. Written because the repo's own gate requires a changeset from every
  published package whose `package.json` is touched, and Dependabot does not write one — not because
  these bumps are known to alter what consumers receive.

  🔴 Whether they DO alter it is unmeasured here. The honest test is whether the packed tarball
  changes byte for byte, which is the instrument this repo already uses for the licence text; it
  does not exist for this question yet. Until it does, a changeset is the conservative answer: a
  version nobody needed costs a patch number, a missing one ships a change with no record.

- Updated dependencies
  [[`137bf22`](https://github.com/KlangHaus/grundtone/commit/137bf223f9b49a69c82c04e7e6c43103d7999595)]:
  - @grundtone/core@3.2.3

## 3.2.2 - 2026-09-24

### Patch Changes

- [#231](https://github.com/KlangHaus/grundtone/pull/231)
  [`8930bbe`](https://github.com/KlangHaus/grundtone/commit/8930bbef4f321511d54e2c10de0fc28ec9e23b53)
  Thanks [@allanasp](https://github.com/allanasp)! - Ship the MIT licence text inside the package
  itself.

  Every package already declared `license: MIT`, and npm has served that to everyone installing them
  — but the text existed nowhere in the repository, and the README's licence badge linked to a file
  that answered 404. npm includes `LICENSE` from the package directory only; it does not reach up to
  a monorepo root, so a root-level file would satisfy a human browsing GitHub and nobody who
  installs the package.

  No terms change: this makes the grant that was already published readable in the artefact that
  carries it.

- Updated dependencies
  [[`8930bbe`](https://github.com/KlangHaus/grundtone/commit/8930bbef4f321511d54e2c10de0fc28ec9e23b53)]:
  - @grundtone/core@3.2.2

## 3.2.0 - 2026-09-19

### Patch Changes

- Updated dependencies
  [[`90bc07d`](https://github.com/KlangHaus/grundtone/commit/90bc07df2e7cdff7368a692fdd60f354da5445d2)]:
  - @grundtone/core@3.2.0

## 3.0.0 - 2026-08-23

### Major Changes

- [#155](https://github.com/KlangHaus/grundtone/pull/155)
  [`e4ae9d6`](https://github.com/KlangHaus/grundtone/commit/e4ae9d6947bd21716476c776fdea80b2f51d307c)
  Thanks [@allanasp](https://github.com/allanasp)! - grundtone 3.0.0 — develop becomes the published
  line.

  The 2.x line was cut from main and never flowed back, so develop and npm drifted apart. Rather
  than port main's surface onto develop, this release accepts develop as the source of truth and
  declares what that costs.

  BREAKING: 20 public exports and 4 export-map entry points are removed. Every one is declared in
  .api-removals.json with the reason beside it. Nineteen of the twenty never existed in develop;
  none of our three internal consumers import any of them. External consumers cannot be enumerated,
  which is precisely why this is a major and not a minor.

  Consumers must update their dependency explicitly: `^2.x` does not match 3.0.0.

  @grundtone/react-native is deliberately NOT included — it sits ten minor versions behind npm on
  develop, and publishing it here would ship a regression wrapped in a higher number. Its fate is a
  separate decision.

### Patch Changes

- Updated dependencies
  [[`e4ae9d6`](https://github.com/KlangHaus/grundtone/commit/e4ae9d6947bd21716476c776fdea80b2f51d307c)]:
  - @grundtone/core@3.0.0

## 2.12.0 - 2026-03-22

### Minor Changes

- [`fc456bf`](https://github.com/grundtone/grundtone/commit/fc456bfc25e1263f3fc19140f8108698072c269d)
  Thanks [@allanasp](https://github.com/allanasp)! - Add FileUpload, PasswordInput, OtpInput,
  Fieldset, and password/OTP validators

  - **design-system**: Add `_file-upload.scss` (modern drop zone), `_password-input.scss` (show/hide
    toggle), `_otp-input.scss` (single-digit fields), `_fieldset.scss` (form grouping). Web docs for
    all four with CodePreview.
  - **vue**: Add `GTFileUpload` (drag-and-drop, file validation, 12 tests), `GTPasswordInput`
    (eye/eye-off icon toggle, spellcheck=false, 12 tests), `GTOtpInput` (auto-advance, paste, filled
    state, 12 tests)
  - **utils**: Add `isStrongPassword`, `getPasswordStrength`, `isValidOtp` validation functions +
    `password()`, `passwordStrength()`, `otp()` validator factories
  - **icons**: Add eye, eye-off, upload, file SVG icons (17 total)

## 2.8.0 - 2026-03-21

### Minor Changes

- [`ccb6a4e`](https://github.com/grundtone/grundtone/commit/ccb6a4e5833b18115cf520ef625c802ed55c42ba)
  Thanks [@allanasp](https://github.com/allanasp)! - Add DateInput component for day/month/year date
  entry

  - **design-system**: Add `_date-input.scss` with flex layout, field widths
    (`box-sizing: content-box` for correct sizing across all input sizes), and sub-labels
  - **vue**: Add `GTDateInput` component with auto-advance, numeric filtering, accessible markup
    (`role="group"`, `aria-labelledby`, per-field labels, `inputmode="numeric"`)
  - **vue**: Add `useDateField` composable — reactive date validation with
    `UseFieldReturn`-compatible interface for `useFormValidation` integration
  - **utils**: Add `isValidDate`, `isDateInPast`, `isDateInFuture` validation functions and
    `date()`, `datePast()`, `dateFuture()` validators

- [`9cf5217`](https://github.com/grundtone/grundtone/commit/9cf52174c298cab51259a2ca948523eef26a1516)
  Thanks [@allanasp](https://github.com/allanasp)! - Add SkipLink, Spinner, and Modal components
  with shared animations and utilities

  - **design-system**: Add `_animations.scss` (shared keyframes: fade, scale, slide-up/down/right,
    spin), `_modal.scss` (BEM + 6 transition modes), `_spinner.scss`, Modal vanilla JS behavior
    (focus trap, scroll lock, open/close events)
  - **vue**: Add `GTSkipLink` (keyboard-only skip-to-content link), `GTSpinner` (sm/lg, light/dark,
    text, backdrop), `GTModal` (Teleport, Vue Transition, persistent variant, 6 animation modes)
  - **react-native**: Add `GTSpinner` (Animated.View rotation) and `GTModal` (RN Modal wrapper with
    theme tokens)
  - **utils**: Add `createFocusTrap()` and `createScrollLock()` (framework-agnostic DOM utilities)
  - Fix Dart Sass deprecations (nth→list.nth, slash division→interpolated strings)
  - Fix Accordion test, docs changelog frontmatter, docs missing dependencies
  - Add CLAUDE.md files for AI-assisted development context
  - Add blog, shop, login, signup pages to Vue playground

## 2.1.0 - 2026-03-21

### Minor Changes

- [`36758db`](https://github.com/grundtone/grundtone/commit/36758db0b2b3823e5a71e5bc7b14ed80b7ee4a25)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTInput component with label, help text,
  error state, and accessibility support across all platforms. Includes generateId utility, SCSS
  element reset and component classes, Vue SFC with 27 tests, React Native component, docs for
  Vue/web/RN, demos, and playground examples.

### Patch Changes

- Updated dependencies
  [[`fe730ff`](https://github.com/grundtone/grundtone/commit/fe730ff700a9801f6985aa326d899fdb03e0f88f)]:
  - @grundtone/core@2.1.0

## 2.0.0 - 2026-03-09

### Major Changes

- [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60)
  Thanks [@allanasp](https://github.com/allanasp)! - And it begins! The Ui library

  - design token
  - components in vue
  - types
  - composables/hooks

- [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60)
  Thanks [@allanasp](https://github.com/allanasp)! - Complete v1.0.0 release of Grundtone - a Vue 3
  design system with:

### Patch Changes

- [`8e5f24b`](https://github.com/grundtone/grundtone/commit/8e5f24b04c6bf8807069caa8ebc941584f165c31)
  Thanks [@allanasp](https://github.com/allanasp)! - Add comprehensive platform-specific
  documentation and 12-column grid system

  Major updates:

  - Added platform-specific usage examples (Web, iOS, Android, React Native) to all design token
    pages
  - Created new conceptual guide "Design Tokens vs Utilities" explaining cross-platform workflow
  - Added complete 12-column CSS Grid system with responsive utilities
  - Refactored spacing scale to industry-standard 0-6 system

  New features:

  - Grid utilities: .grid, .grid-cols-_, .col-span-_, .gap-\*, responsive variants
  - Standardized spacing utilities: .m-0 to .m-6, .p-0 to .p-6 with directional variants
  - Platform-specific code examples in Swift, Kotlin, and TypeScript

  Breaking changes:

  - Spacing scale simplified: removed non-standard sizes (305, 405, 505, etc.) - migrate to standard
    0-6 scale

- Updated dependencies
  [[`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26),
  [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26),
  [`cd4c165`](https://github.com/grundtone/grundtone/commit/cd4c1659c34d925d5744502f01b8d8eb97d128c0),
  [`6a885a9`](https://github.com/grundtone/grundtone/commit/6a885a9d0ac1a0ee15647529b9bc998db7b5863f),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`8e5f24b`](https://github.com/grundtone/grundtone/commit/8e5f24b04c6bf8807069caa8ebc941584f165c31),
  [`7ed86fa`](https://github.com/grundtone/grundtone/commit/7ed86facc17a308f5532ff235fad5d94a37b044c)]:
  - @grundtone/core@2.0.0

## 1.0.0 - 2025-12-31

### Major Changes

- [`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)
  Thanks [@allanasp](https://github.com/allanasp)! - Initial release of Grundtone design system with
  grid system, design tokens, Vue 3 components, and Nuxt module

### Patch Changes

- Updated dependencies
  [[`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)]:
  - @grundtone/core@1.0.0
