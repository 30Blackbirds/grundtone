# @grundtone/react-native

## 3.3.1 - 2026-12-29

### Patch Changes

- [#572](https://github.com/30Blackbirds/grundtone/pull/572)
  [`6cf4c4b`](https://github.com/30Blackbirds/grundtone/commit/6cf4c4b9668081791f75113440252067700695ca)
  Thanks [@allanasp](https://github.com/allanasp)! - The area behind `GTModal` and the calendar of
  `GTDatePicker` has the theme's `modalBackdrop` colour. It was the same black in every theme. In
  the default themes it is darker behind the calendar, and behind both in dark mode.

## 3.3.0 - 2026-12-27

### Minor Changes

- [#524](https://github.com/30Blackbirds/grundtone/pull/524)
  [`a0f08b7`](https://github.com/30Blackbirds/grundtone/commit/a0f08b78d03f93ba077d94e85044ac4937fbfd22)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTAddressInput` says so when the address
  service does not answer, instead of "No addresses found". Change the text with `searchErrorText`.
  The list no longer shows "No addresses found" for a moment while a newer search is running.

## 3.2.1 - 2026-12-23

### Patch Changes

- [#462](https://github.com/30Blackbirds/grundtone/pull/462)
  [`059fb85`](https://github.com/30Blackbirds/grundtone/commit/059fb85f69fd35f1af32470ffed710603a44d761)
  Thanks [@allanasp](https://github.com/allanasp)! - The default colours are easier to see, in light
  and dark mode. The names do not change, and a theme that sets its own values keeps them.

  - `borderMedium`, the edge of inputs, checkboxes, toggles and menus, is at least 3:1 against every
    surface: `#838a91` in light mode and
    `[#777777](https://github.com/30Blackbirds/grundtone/issues/777777)` in dark mode. It was
    1.32–2.32:1.
  - `borderStrong` follows, so it is still the stronger of the two: `#6c757d` and `#8c8c8c`.
  - `focusRing` is at least 3:1 against every surface. It was about 1.5:1. The ring around a field
    with an error is stronger too.
  - `textSecondary` (`#5f676e`), `error` (`#c92a3a`) and `textPlaceholder` (`#6b6b6b`, dark
    `[#949494](https://github.com/30Blackbirds/grundtone/issues/949494)`) are at least 4.5:1 against
    every surface.
  - The placeholder in GTInput, GTTextarea, GTSearchField and GTSelect, and in the matching CSS
    classes, uses `textPlaceholder` at full strength. It was faded, and an empty GTSelect faded its
    border too.
  - GTSearchField: the "no results" line uses the secondary text colour instead of faded text.
  - GTAlert: text in the footer is no longer faded to 30 %. Only the line above it is.

- Updated dependencies
  [[`137818e`](https://github.com/30Blackbirds/grundtone/commit/137818e23c1c4986026a88b47a79ad7c51a3e73f),
  [`059fb85`](https://github.com/30Blackbirds/grundtone/commit/059fb85f69fd35f1af32470ffed710603a44d761)]:
  - @grundtone/icons@3.12.0
  - @grundtone/core@3.12.0

## 3.2.0 - 2026-12-23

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

### Patch Changes

- Updated dependencies
  [[`58e7a57`](https://github.com/30Blackbirds/grundtone/commit/58e7a574dad4925976957e008db99df526a7f7fc),
  [`c52700b`](https://github.com/30Blackbirds/grundtone/commit/c52700ba5d68025f8de18ccedb5e8b6f4b66b391),
  [`a70bcad`](https://github.com/30Blackbirds/grundtone/commit/a70bcad740c159fd35e06b81c1ede327b946d1ff),
  [`e855bc1`](https://github.com/30Blackbirds/grundtone/commit/e855bc1a70366e66de276f0d0b58cce6a1f4387e)]:
  - @grundtone/icons@3.11.0
  - @grundtone/utils@3.11.0

## 3.1.1 - 2026-12-21

### Patch Changes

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

- Updated dependencies
  [[`69c1d91`](https://github.com/30Blackbirds/grundtone/commit/69c1d91396ff2359e9b486af4ee0d71d05d9ab39),
  [`4cc54ab`](https://github.com/30Blackbirds/grundtone/commit/4cc54ab64b9dd27f3ff6dbe10989458cd253afbe),
  [`56f2ec4`](https://github.com/30Blackbirds/grundtone/commit/56f2ec43b367827be6d65a39e24d012134477e2b)]:
  - @grundtone/utils@3.8.0
  - @grundtone/core@3.8.0

## 3.1.0 - 2026-12-19

### Minor Changes

- [#399](https://github.com/30Blackbirds/grundtone/pull/399)
  [`9f15bc6`](https://github.com/30Blackbirds/grundtone/commit/9f15bc622b9ff3cf602804bdf51ce15fb09e6157)
  Thanks [@allanasp](https://github.com/allanasp)! - Card window variant and the tokens behind it:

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
    `titlebar` slot for controls such as a close button), a solid border, a hard offset shadow and
    the theme radius, using tokens only. `applyThemeToDOM()` sets the border width properties.
  - Vue: `GTButton` `as` is typed `string | Component`, so `:as="RouterLink"` needs no cast. Only a
    native `<button>` gets the `disabled` attribute (an `<a>` no longer renders `disabled="false"`).
    A disabled non-button renders `aria-disabled="true"`, drops `href` and `to`, takes
    `tabindex="-1"` and blocks click, Enter and Space; a disabled component renders as a plain
    `<a>`.
  - React Native: `shadowToRN(layers, colors)` resolves colour-token layers; new
    `borderWidthsToRN()`.
  - MCP: republished so the catalog describes the new card variant.

### Patch Changes

- Updated dependencies
  [[`9f15bc6`](https://github.com/30Blackbirds/grundtone/commit/9f15bc622b9ff3cf602804bdf51ce15fb09e6157)]:
  - @grundtone/core@3.6.0
  - @grundtone/utils@3.6.0

## 3.0.3 - 2026-12-19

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
  - @grundtone/utils@3.5.0
  - @grundtone/icons@3.5.0

## 3.0.2 - 2026-09-28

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
  - @grundtone/icons@3.2.3
  - @grundtone/utils@3.2.3

## 3.0.1 - 2026-09-24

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
  - @grundtone/icons@3.2.2
  - @grundtone/utils@3.2.2

## 3.0.0 - 2026-09-19

### Major Changes

- [#175](https://github.com/KlangHaus/grundtone/pull/175)
  [`ce52263`](https://github.com/KlangHaus/grundtone/commit/ce522637f7362daf504b9efb03443f735dfffeae)
  Thanks [@allanasp](https://github.com/allanasp)! - Brings `@grundtone/react-native` onto the 3.x
  line with the rest of the family, and stops it pinning its siblings to an exact version.

  **It was never broken against 3.x** — it builds and tests green against the 3.0 core today, and
  none of the five APIs it imports (`createTheme`, `iconRegistry`, `resolveThemeMode`, `required`,
  `email`) were touched by the 3.0 removals, which were confined to `@grundtone/vue`. The colour
  palette is byte-for-byte the same 39 slots in 2.22.0 and 3.0.0.

  **What it was, was isolated.** The published 2.22.0 pinned `@grundtone/core` to `2.22.0` exactly,
  so a consumer following this package's own README —
  `npm install @grundtone/react-native @grundtone/core` — ended up with two copies of core: 3.x at
  the top and 2.22.0 nested underneath. It worked only because the two palettes happened to be
  identical. The dependencies are now `workspace:^`, which publishes as `^3.0.0` and lets a
  consumer's own 3.x satisfy them.

### Patch Changes

- Updated dependencies
  [[`90bc07d`](https://github.com/KlangHaus/grundtone/commit/90bc07df2e7cdff7368a692fdd60f354da5445d2),
  [`97e4bb9`](https://github.com/KlangHaus/grundtone/commit/97e4bb9b100dbe8ca98a71e52012ee9bc28c3005)]:
  - @grundtone/core@3.2.0
  - @grundtone/icons@3.2.0
  - @grundtone/utils@3.2.0

## 2.12.0 - 2026-03-22

### Patch Changes

- Updated dependencies
  [[`fc456bf`](https://github.com/grundtone/grundtone/commit/fc456bfc25e1263f3fc19140f8108698072c269d)]:
  - @grundtone/utils@2.12.0
  - @grundtone/icons@2.2.0

## 2.11.0 - 2026-03-22

### Minor Changes

- [`c37762e`](https://github.com/grundtone/grundtone/commit/c37762e4ae7944dffc13d04de43a5b0ba83fcf32)
  Thanks [@allanasp](https://github.com/allanasp)! - Add Stepper component, checkout flow, and fixes

  - **design-system**: Add `_stepper.scss` (horizontal dots, checkmarks, connecting lines,
    error/simple variants)
  - **vue**: Add `GTStepper` molecule (14 tests) with v-model:activeStep, allClickable, simple
    variant. Fix Input charWidth with padding compensation. Fix Breadcrumb li margin override. Add
    checkout flow to Vue playground (4-step: Cart → Delivery → Payment → Confirm using GTStepper,
    GTAddressInput, GTCard, GTRadioGroup, GTCheckbox, useField, useToast).
  - **react-native**: Add `GTStepper` with Pressable steps and dot/check/error indicators

## 2.10.0 - 2026-03-22

### Minor Changes

- [`200846b`](https://github.com/grundtone/grundtone/commit/200846b19a450ca48fc97919cf858989483c4318)
  Thanks [@allanasp](https://github.com/allanasp)! - Add Tooltip component, Toast playground updates

  - **design-system**: Add `_tooltip.scss` (dark minimal Sonner-style bubble with auto-positioning
    and arrow)
  - **vue**: Add `GTTooltip` atom (click with help icon, hover with 300ms delay, auto-flips
    top↔bottom, 13 tests). Toast icons vertically centered. Toast added to all playgrounds with
    variant icons.
  - **react-native**: Add `GTTooltip` (long-press trigger with Modal overlay). Toast vertically
    centered.

## 2.9.1 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`009ab18`](https://github.com/grundtone/grundtone/commit/009ab18cbff1652f5b42665bfcc7bc37a4e310b7)]:
  - @grundtone/icons@2.1.2

## 2.9.0 - 2026-03-21

### Minor Changes

- [`efee6cf`](https://github.com/grundtone/grundtone/commit/efee6cfe57c2ec6f038bd2ddc7bd7004a71e2a67)
  Thanks [@allanasp](https://github.com/allanasp)! - Add OverflowMenu, SearchField, Tag, Textarea,
  BackLink, and BackToTop components

  - **design-system**: Add `_overflow-menu.scss` (dropdown with keyboard nav, smart positioning),
    `_search-field.scss` (input + submit with magnifying glass icon, suggestions dropdown),
    `_tag.scss` (interactive metadata: display, dismissible, selectable), `_textarea.scss`
    (multi-line input with character count), redesign `_back-link.scss` (baked-in styling with CSS
    arrow), `_back-to-top.scss` (sticky scroll button, mobile icon-only). Add OverflowMenu and
    BackToTop vanilla JS behaviors.
  - **vue**: Add `GTOverflowMenu` (18 tests), `GTSearchField` (17 tests), `GTTag` (15 tests),
    `GTTextarea` (20 tests), `GTBackLink` (5 tests), `GTBackToTop` (8 tests). Move SearchField from
    atoms to molecules.
  - **react-native**: Add `GTOverflowMenu` (Modal + FlatList), `GTSearchField` (TextInput + submit),
    `GTTag` (Pressable with selected/dismissible), `GTTextarea` (multiline with count), `GTBackLink`
    (chevron + optional label), `GTBackToTop` (ScrollView ref).
  - **icons**: Add missing `external-link` SVG icon to navigation category (fixes Card component
    warning).

### Patch Changes

- Updated dependencies
  [[`efee6cf`](https://github.com/grundtone/grundtone/commit/efee6cfe57c2ec6f038bd2ddc7bd7004a71e2a67)]:
  - @grundtone/icons@2.1.1

## 2.8.0 - 2026-03-21

### Minor Changes

- [`8fc757a`](https://github.com/grundtone/grundtone/commit/8fc757a37e5cb862f4d6c48b8a1271088535ff6d)
  Thanks [@allanasp](https://github.com/allanasp)! - Add Radio, Checkbox, and CheckboxGroup
  components

  - **design-system**: Add `_choice.scss` with shared BEM for radio/checkbox (native hidden inputs +
    custom indicators), CodePreview examples for Modal/Radio/Checkbox
  - **vue**: Add `GTCheckbox` (standalone atom), `GTRadioGroup` and `GTCheckboxGroup` (molecules)
    with option hints and collapse content slots
  - **react-native**: Add `GTRadioGroup` and `GTCheckboxGroup` with Pressable + custom indicators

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

### Patch Changes

- Updated dependencies
  [[`ccb6a4e`](https://github.com/grundtone/grundtone/commit/ccb6a4e5833b18115cf520ef625c802ed55c42ba),
  [`9cf5217`](https://github.com/grundtone/grundtone/commit/9cf52174c298cab51259a2ca948523eef26a1516)]:
  - @grundtone/utils@2.8.0

## 2.6.0 - 2026-03-21

### Minor Changes

- [`a8f16af`](https://github.com/grundtone/grundtone/commit/a8f16af2101e8fddec6e5e7e08cf287ca76937f4)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTTabs with underline, segment, pill
  variants and slide transitions

## 2.5.0 - 2026-03-21

### Minor Changes

- [`47eec5f`](https://github.com/grundtone/grundtone/commit/47eec5f72d7299faf3b97bfc32513d6df4ff9ea4)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTSelect, GTAutocomplete, GTAddressInput
  with DAWA integration

## 2.4.0 - 2026-03-21

### Minor Changes

- [`b24dbd9`](https://github.com/grundtone/grundtone/commit/b24dbd9a10bf80685d571ab69ff40ec1098fc9a6)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTAccordion with 3 variants, 3 transitions,
  animated RN expand/collapse

## 2.3.0 - 2026-03-21

### Minor Changes

- [`f155ea5`](https://github.com/grundtone/grundtone/commit/f155ea5b91ab9e7393a96dc3654aa92b46210db5)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTDetails disclosure component with
  default, subtle, and card variants

## 2.2.0 - 2026-03-21

### Minor Changes

- [`d087e51`](https://github.com/grundtone/grundtone/commit/d087e51106acb475d92a51e063ce540a0ea41d47)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTBadge component, replace legacy .tag, fix
  AnchorLinks click highlight

## 2.1.0 - 2026-03-21

### Minor Changes

- [`36758db`](https://github.com/grundtone/grundtone/commit/36758db0b2b3823e5a71e5bc7b14ed80b7ee4a25)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTInput component with label, help text,
  error state, and accessibility support across all platforms. Includes generateId utility, SCSS
  element reset and component classes, Vue SFC with 27 tests, React Native component, docs for
  Vue/web/RN, demos, and playground examples.

- [`33219d3`](https://github.com/grundtone/grundtone/commit/33219d309b4ad6f56df0f02083a5730f5543a1d4)
  Thanks [@allanasp](https://github.com/allanasp)! - feat: add GTAlert component with Expo Snack
  embeds

  - New status icons: info-circle, check-circle, alert-triangle, alert-circle (status category)
  - Design system: `.alert` CSS component with 4 semantic variants, transparent backgrounds
  - Vue: GTAlert molecule with heading, icon, dismissible, footer slot
  - React Native: GTAlert with theme-driven transparent backgrounds
  - Re-export `createTheme` from `@grundtone/react-native`
  - Replace callout with alert (breaking: `.callout` removed)
  - Docs: Expo Snack embeds for interactive RN component previews

- [`fe730ff`](https://github.com/grundtone/grundtone/commit/fe730ff700a9801f6985aa326d899fdb03e0f88f)
  Thanks [@allanasp](https://github.com/allanasp)! - feat: icon categories, configurable icon color,
  RN components (GTIcon, GTButton), Expo playground

  - Icon system: subdirectory-based categories, auto-generated registry with category metadata
  - Core config: add `iconColor` to `defineGrundtoneConfig` with three-layer resolution (prop →
    config → currentColor)
  - Design system: icon utility SCSS classes with prefix support (`{prefix}-icon`)
  - Vue Icon: add `color` prop with config fallback
  - React Native: GTIcon (react-native-svg) and GTButton (Pressable) components with full theme
    support
  - Expo playground: SDK 54, pnpm workspace, expo-router with Grundtone theme provider
  - Docs: web icon classes, RN icons, icon gallery component, nav restructure (Design System,
    Frameworks dropdown, Core Concepts dropdown)
  - Third-party: credit react-native-svg

### Patch Changes

- [`1e90785`](https://github.com/grundtone/grundtone/commit/1e90785ab0b0ad5df1437a1b87e15db602582cd6)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTCookieMessage and GTAnchorLinks
  components, cookie icon, fix RN Card shadow types

- Updated dependencies
  [[`36758db`](https://github.com/grundtone/grundtone/commit/36758db0b2b3823e5a71e5bc7b14ed80b7ee4a25),
  [`1e90785`](https://github.com/grundtone/grundtone/commit/1e90785ab0b0ad5df1437a1b87e15db602582cd6),
  [`33219d3`](https://github.com/grundtone/grundtone/commit/33219d309b4ad6f56df0f02083a5730f5543a1d4),
  [`fe730ff`](https://github.com/grundtone/grundtone/commit/fe730ff700a9801f6985aa326d899fdb03e0f88f)]:
  - @grundtone/utils@2.1.0
  - @grundtone/icons@2.1.0
  - @grundtone/core@2.1.0

## 2.0.0 - 2026-03-09

### Minor Changes

- [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26)
  Thanks [@allanasp](https://github.com/allanasp)! - Add branding system with logo variants and
  platform helpers.

  - `createBranding()` factory for centralised brand name, tagline, and logo paths
  - Six logo variants (primary 1080, pwa512, pwa192, appleTouchIcon 180, favicon32, favicon16)
  - Web: `brandingHeadTags()` generates favicon/apple-touch-icon `<link>` tags
  - React Native: `getLogoSource()` returns `ImageSourcePropType` for `<Image>`
  - Build script `scripts/generate-logo-variants.ts` to regenerate variants from source

### Patch Changes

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
