# @grundtone/icons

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

## 3.12.0 - 2026-12-23

### Minor Changes

- [#463](https://github.com/30Blackbirds/grundtone/pull/463)
  [`137818e`](https://github.com/30Blackbirds/grundtone/commit/137818e23c1c4986026a88b47a79ad7c51a3e73f)
  Thanks [@allanasp](https://github.com/allanasp)! - A second look for every icon, and 29 new icons:

  - `pixelIconRegistry`: all icons as pixel drawings on a 16 by 16 grid, like the icons of early
    desktop computers, under the same names as `iconRegistry`. Provide it instead of `iconRegistry`
    and every `GTIcon` follows, in Vue, Nuxt and React Native. `iconRegistry` stays the default and
    its existing icons are unchanged.
  - New icons in both looks: `amplifier`, `arrow-down`, `arrow-up`, `bell`, `bookmark`, `camera`,
    `clock`, `code`, `door`, `drum`, `filter`, `guitar`, `headphones`, `heart`, `layers`, `map-pin`,
    `mic`, `monitor`, `music`, `parking`, `plug`, `receipt`, `redo`, `smartphone`, `speaker`,
    `tablet`, `undo`, `video`, `wifi`.
  - MCP: the icon search knows the new names and mentions both registries.

## 3.11.0 - 2026-12-23

### Minor Changes

- [#449](https://github.com/30Blackbirds/grundtone/pull/449)
  [`58e7a57`](https://github.com/30Blackbirds/grundtone/commit/58e7a574dad4925976957e008db99df526a7f7fc)
  Thanks [@allanasp](https://github.com/allanasp)! - Add 21 icons from Lucide: `star`, `sun`,
  `moon`, `save`, `printer`, `file-plus`, `folder-plus`, `more-vertical`, `minus`, `type`,
  `history`, `languages`, `git-compare` (action), `columns`, `panel-left`, `panel-right`
  (navigation), `git-branch`, `git-commit`, `hash`, `lock` and `target` (object).

- [#447](https://github.com/30Blackbirds/grundtone/pull/447)
  [`c52700b`](https://github.com/30Blackbirds/grundtone/commit/c52700ba5d68025f8de18ccedb5e8b6f4b66b391)
  Thanks [@allanasp](https://github.com/allanasp)! - A sortable list and two icons:

  - `GTSortableList`: a list people put in order. Drag a row by its grip with a mouse, finger or
    pen; or use the Move up and Move down buttons, or Alt+Up and Alt+Down on the grip. Focus follows
    the moved row and a polite live region reads the new position. `v-model` or `items`, `itemKey`,
    `disabled`; every word is a prop (`moveUpLabel`, `moveDownLabel`, `handleLabel`, `itemText`,
    `announce`), with English defaults. Emits `update:modelValue` and `reorder`
    (`{ from, to, item, items }`). Slots `item` and `actions`. Rows slide into place, except under
    `prefers-reduced-motion`.
  - Icons: `grip-vertical` and `more-horizontal`, from Lucide.
  - Design system: plain CSS for `.sortable-list`.
  - Nuxt: `GTSortableList` is auto-imported.
  - MCP: republished so the catalog includes the new component.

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

## 3.9.0 - 2026-12-21

### Minor Changes

- [#422](https://github.com/30Blackbirds/grundtone/pull/422)
  [`0f2a16b`](https://github.com/30Blackbirds/grundtone/commit/0f2a16ba998e8e827a855e315d9f724e2ab0301a)
  Thanks [@allanasp](https://github.com/allanasp)! - Menu bar, status lamp, controlled menus and
  three icons:

  - `GTMenuBar`: application menu bar following the WAI-ARIA menubar pattern. Arrow keys move across
    the menus, one menu is open at a time, pointing switches menus once one is open, and letters
    jump to items. Data-driven items with shortcut text, separators, `checked`, `disabled` and
    `onSelect`; slots `start`, `label` and `end`.
  - `GTStatusLamp`: status dot with a label (`ok`, `warning`, `error`, `idle`, `busy`), sizes `sm`
    and `md`, optional pulse while busy (off under `prefers-reduced-motion`), the state in words for
    screen readers.
  - `GTOverflowMenu`: `v-model:open`; without `open` the menu keeps its own state as before. New
    item field `checked` (`menuitemcheckbox`). Down and Up on the closed trigger open the menu, and
    letters jump to items. A click outside that moves focus, e.g. into a text field, no longer gets
    its focus taken back.
  - Icons: `globe`, `send`, `file-text`.
  - Design system: plain CSS for `.menu-bar`, `.status-lamp` and `.overflow-menu__checkmark`.
  - Nuxt: the new components are auto-imported.
  - MCP: republished so the catalog includes the new components.

## 3.7.0 - 2026-12-21

### Minor Changes

- [#407](https://github.com/30Blackbirds/grundtone/pull/407)
  [`3e7fcf8`](https://github.com/30Blackbirds/grundtone/commit/3e7fcf88f44b36a461c9a757a296f006286de35d)
  Thanks [@allanasp](https://github.com/allanasp)! - Add 20 icons to `@grundtone/icons` (plus,
  help-circle, activity, sliders-horizontal, log-out, user, keyboard, book-open, braces,
  message-square, mail, copy, box, building-2, app-window, chevron-down, image, layout-grid, tag,
  rocket) and a new `object` category. Add `applyThemeTokens()` to `@grundtone/vue`, which writes
  only the CSS variables it is given; `applyThemeToDOM()` is unchanged.

## 3.5.0 - 2026-12-19

### Patch Changes

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.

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

## 3.2.0 - 2026-09-19

### Minor Changes

- [#205](https://github.com/KlangHaus/grundtone/pull/205)
  [`97e4bb9`](https://github.com/KlangHaus/grundtone/commit/97e4bb9b100dbe8ca98a71e52012ee9bc28c3005)
  Thanks [@allanasp](https://github.com/allanasp)! - Seven navigation icons: `home`, `folder`,
  `users`, `list`, `key`, `credit-card`, `settings`, taken from Feather (MIT, see
  `THIRD-PARTY-NOTICES.md`, now included in the package) and drawn like the rest of the set.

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

## 2.2.0 - 2026-03-22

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

## 2.1.2 - 2026-03-21

### Patch Changes

- [`009ab18`](https://github.com/grundtone/grundtone/commit/009ab18cbff1652f5b42665bfcc7bc37a4e310b7)
  Thanks [@allanasp](https://github.com/allanasp)! - Add Toast component, chevron-up icon, and
  prefix refactor for all new components

  - **vue**: Add `GTToast`, `GTToastContainer`, and `useToast` composable (Sonner-style with
    countdown bar, stacking, rich colors, 15 tests). Add chevron-up icon for BackToTop.
  - **vue**: Prefix refactor — all new components (Tag, BackLink, BackToTop, Textarea, Checkbox,
    RadioGroup, CheckboxGroup, SearchField, OverflowMenu, Toast, Modal) now use `getClassPrefix()`
    in templates and `<style lang="scss">` blocks with `$prefix` and `tokens.*` namespace, matching
    the existing Badge/Input/Button pattern.
  - **icons**: Add `chevron-up` SVG icon to navigation category (13 icons total).

## 2.1.1 - 2026-03-21

### Patch Changes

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

## 2.1.0 - 2026-03-21

### Minor Changes

- [`1e90785`](https://github.com/grundtone/grundtone/commit/1e90785ab0b0ad5df1437a1b87e15db602582cd6)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTCookieMessage and GTAnchorLinks
  components, cookie icon, fix RN Card shadow types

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
