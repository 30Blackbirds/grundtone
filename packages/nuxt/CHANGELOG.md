# @grundtone/nuxt

## 3.45.0 - 2027-01-02

### Minor Changes

- [#610](https://github.com/30Blackbirds/grundtone/pull/610)
  [`6ebd773`](https://github.com/30Blackbirds/grundtone/commit/6ebd773f01b1b07d538e363d09902f1d3a269e9e)
  Thanks [@allanasp](https://github.com/allanasp)! - Three new components

  - `GTPopover`: a button that opens a panel with anything in it, such as a short form or filters.
    It stays in the window, and is not cut off by a table or panel that scrolls
  - `GTContextMenu`: a menu on right click, on a long press and on the menu key. It has the items
    and groups of `GTOverflowMenu`, and one menu can serve a whole list or table
  - `GTToggleGroup`: a segmented control with one option chosen, or any number with `multiple`. Made
    of radio buttons or checkboxes, and as high as a button. The design system has it too:
    `.toggle-group`

### Patch Changes

- Updated dependencies
  [[`6ebd773`](https://github.com/30Blackbirds/grundtone/commit/6ebd773f01b1b07d538e363d09902f1d3a269e9e)]:
  - @grundtone/vue@3.45.0
  - @grundtone/design-system@3.45.0

## 3.44.0 - 2027-01-01

### Patch Changes

- Updated dependencies
  [[`6cdd691`](https://github.com/30Blackbirds/grundtone/commit/6cdd6919333d573f9015350bb93841080eca479c)]:
  - @grundtone/vue@3.44.0
  - @grundtone/design-system@3.44.0

## 3.43.1 - 2027-01-01

### Patch Changes

- Updated dependencies
  [[`634c141`](https://github.com/30Blackbirds/grundtone/commit/634c1417d2b426c52f716ecb85c05a9becde55cf)]:
  - @grundtone/vue@3.43.1

## 3.43.0 - 2026-12-31

### Patch Changes

- Updated dependencies
  [[`fe86867`](https://github.com/30Blackbirds/grundtone/commit/fe86867965bedd9e285013e46a8edb8333287424)]:
  - @grundtone/vue@3.43.0
  - @grundtone/design-system@3.43.0

## 3.42.0 - 2026-12-31

### Patch Changes

- Updated dependencies
  [[`10c59bd`](https://github.com/30Blackbirds/grundtone/commit/10c59bd28023ba3c9bf8f0d7a93364eb875d5a74)]:
  - @grundtone/vue@3.42.0
  - @grundtone/design-system@3.42.0

## 3.41.0 - 2026-12-31

### Patch Changes

- Updated dependencies
  [[`22fb2ae`](https://github.com/30Blackbirds/grundtone/commit/22fb2aebaf8dec2f800a1184047030aa4d79af5e)]:
  - @grundtone/design-system@3.41.0
  - @grundtone/vue@3.41.0

## 3.40.0 - 2026-12-30

### Minor Changes

- [#590](https://github.com/30Blackbirds/grundtone/pull/590)
  [`32caf0c`](https://github.com/30Blackbirds/grundtone/commit/32caf0ca2ac31f589bcec8b6f4e7fbe6cf9065cc)
  Thanks [@allanasp](https://github.com/allanasp)! - - New `GTBarChart`: one series of bars, for
  example one per day, without a chart library. One bar can stand out, the value shows on hover and
  with the arrow keys, and screen readers get a table. A day with nothing is a thin line, and a text
  says so when all are zero

### Patch Changes

- Updated dependencies
  [[`32caf0c`](https://github.com/30Blackbirds/grundtone/commit/32caf0ca2ac31f589bcec8b6f4e7fbe6cf9065cc),
  [`fa7640c`](https://github.com/30Blackbirds/grundtone/commit/fa7640c10f7d14f662189d18967b4f5d7c1d95dc)]:
  - @grundtone/vue@3.40.0
  - @grundtone/design-system@3.40.0

## 3.39.0 - 2026-12-30

### Patch Changes

- Updated dependencies
  [[`648f5d0`](https://github.com/30Blackbirds/grundtone/commit/648f5d0d4f4e945dab3b1e426d33a3757fea5cf7)]:
  - @grundtone/vue@3.39.0
  - @grundtone/design-system@3.39.0

## 3.38.0 - 2026-12-30

### Patch Changes

- Updated dependencies
  [[`41fed59`](https://github.com/30Blackbirds/grundtone/commit/41fed59a440094d2a066d472b5c51fe4b058d26b)]:
  - @grundtone/vue@3.38.0
  - @grundtone/utils@3.38.0
  - @grundtone/icons@3.38.0
  - @grundtone/design-system@3.38.0

## 3.37.0 - 2026-12-30

### Minor Changes

- [#583](https://github.com/30Blackbirds/grundtone/pull/583)
  [`c71a7dd`](https://github.com/30Blackbirds/grundtone/commit/c71a7dd7c4a25334491eb258c7b00e09f735c5e8)
  Thanks [@allanasp](https://github.com/allanasp)! - Add `GTSplitButton`: one main action joined to
  an arrow that opens a menu with others like it. Each half has its own name, focus and disabled
  state.

  `GTOverflowMenu`: `disabled`, and `trigger-class` to give the trigger the look of a button.

  `GTButton`: keeps its name for screen readers while `loading`.

### Patch Changes

- Updated dependencies
  [[`c71a7dd`](https://github.com/30Blackbirds/grundtone/commit/c71a7dd7c4a25334491eb258c7b00e09f735c5e8)]:
  - @grundtone/vue@3.37.0

## 3.36.0 - 2026-12-30

### Patch Changes

- [#581](https://github.com/30Blackbirds/grundtone/pull/581)
  [`bec1b60`](https://github.com/30Blackbirds/grundtone/commit/bec1b6059397349fb526abab4ca8a43f39dd6c80)
  Thanks [@allanasp](https://github.com/allanasp)! - GTItemPicker on one line, and a search that
  takes care of itself.

  - `GTItemPicker`: `find`, an async function in place of `suggestions` and `loading`. The field
    waits for a pause in the typing, drops late answers, says when there are more, and offers to try
    again after an error
  - `GTItemPicker`: `compact` keeps the search box in view, with the chosen one in it, or several as
    tags above it. `mark-match` marks what was searched for
  - `GTItemPicker`: the slots `remove` for the cross and `actions` for all the buttons on a row, and
    `failed` when you search on your own
  - `GTAutocomplete`: `clearable`, `mark`, `failed` with a button that tries again, and the slots
    `clear` and `foot`

- [#580](https://github.com/30Blackbirds/grundtone/pull/580)
  [`b8788d6`](https://github.com/30Blackbirds/grundtone/commit/b8788d622fce1e3df075766f94bb34f63dd5ec70)
  Thanks [@allanasp](https://github.com/allanasp)! - Small tabs, tabs inside tabs, and a counter
  that knows emojis.

  - `GTTabs`: `size="sm"` and `wrap`, and variables for the frame and the fill of the `segment`
    variant. `.tabs--sm` and `.tabs--wrap` in the design system
  - `GTTabs`: a variant no longer reaches tabs inside a panel. The list must be a direct child of
    `.tabs` when you write the markup yourself
  - `GTTabs`: `aria-controls` is left out for a tab without a `GTTabPanel`, instead of pointing at
    nothing
  - `GTInput`, `GTTextarea`: `max-chars` counts an emoji as one character, and the count is read out
    when the typing pauses
  - `GTRadioGroup`: the fieldset is the `radiogroup`, so a name from outside reaches it, and it has
    `aria-required`

- Updated dependencies
  [[`bec1b60`](https://github.com/30Blackbirds/grundtone/commit/bec1b6059397349fb526abab4ca8a43f39dd6c80),
  [`b8788d6`](https://github.com/30Blackbirds/grundtone/commit/b8788d622fce1e3df075766f94bb34f63dd5ec70)]:
  - @grundtone/vue@3.36.0
  - @grundtone/design-system@3.36.0

## 3.35.2 - 2026-12-30

### Patch Changes

- Updated dependencies
  [[`2513ed1`](https://github.com/30Blackbirds/grundtone/commit/2513ed1a289a255d5cf8eb09a07043dc5c32362e)]:
  - @grundtone/vue@3.35.2
  - @grundtone/design-system@3.35.2

## 3.35.1 - 2026-12-29

### Patch Changes

- Updated dependencies
  [[`05e6103`](https://github.com/30Blackbirds/grundtone/commit/05e61039743680d52b6b811bc5b311e02c04e132)]:
  - @grundtone/design-system@3.35.1
  - @grundtone/vue@3.35.1

## 3.35.0 - 2026-12-29

### Patch Changes

- Updated dependencies
  [[`42b6d20`](https://github.com/30Blackbirds/grundtone/commit/42b6d202edd7b25723e8a7b5542432540a619f6b)]:
  - @grundtone/vue@3.35.0
  - @grundtone/design-system@3.35.0

## 3.34.0 - 2026-12-29

### Minor Changes

- [#569](https://github.com/30Blackbirds/grundtone/pull/569)
  [`3b2c2b2`](https://github.com/30Blackbirds/grundtone/commit/3b2c2b210daf671627e476582f8651b488c10884)
  Thanks [@allanasp](https://github.com/allanasp)! - Add `GTItemPicker`: choose one item, or several
  in order, by searching for it. What is chosen is shown as a row with Change and a cross, and the
  search opens in the field. Slots `item`, `suggestion`, `note` and `panel`.

  `GTAutocomplete`: `autoHighlight` makes the first suggestion active at once, so that Enter chooses
  it. An arrow key opens a list again that Escape closed. Enter and the arrow keys are left to an
  input method while it is in use.

### Patch Changes

- Updated dependencies
  [[`3b2c2b2`](https://github.com/30Blackbirds/grundtone/commit/3b2c2b210daf671627e476582f8651b488c10884)]:
  - @grundtone/vue@3.34.0

## 3.33.0 - 2026-12-29

### Patch Changes

- Updated dependencies
  [[`2199158`](https://github.com/30Blackbirds/grundtone/commit/219915878422c8c18704d9754bc308d1c3b4911c)]:
  - @grundtone/vue@3.33.0
  - @grundtone/design-system@3.33.0

## 3.32.0 - 2026-12-29

### Patch Changes

- Updated dependencies
  [[`29ac0e8`](https://github.com/30Blackbirds/grundtone/commit/29ac0e8ea61c3cb324183350e6d0c1aea42a72fe)]:
  - @grundtone/vue@3.32.0
  - @grundtone/design-system@3.32.0
  - @grundtone/utils@3.32.0

## 3.31.0 - 2026-12-29

### Patch Changes

- Updated dependencies
  [[`68993f2`](https://github.com/30Blackbirds/grundtone/commit/68993f23fa83e62639d3ef64b0a53184912bcea4)]:
  - @grundtone/vue@3.31.0

## 3.30.0 - 2026-12-29

### Patch Changes

- [#560](https://github.com/30Blackbirds/grundtone/pull/560)
  [`c54d91f`](https://github.com/30Blackbirds/grundtone/commit/c54d91f4aa77590811ebec173eb0f3e4ab757bd2)
  Thanks [@allanasp](https://github.com/allanasp)! - Fixes in tabs, suggestions, dialogs and
  required labels.

  - `GTTabs`: the old panel is gone at once and no longer pushes the page down while the new one
    slides in.
  - `GTTextarea`: the suggestions open above the text when there is no room below, and are never
    higher than the room there is. The active option follows the mouse, and has a bar in the primary
    colour, also in `GTAutocomplete`.
  - `GTModal`, `GTConfirmDialog` and `GTCommandPalette`: a text field in `initialFocus` has the
    focus at once, so nothing written is lost. The key press that opened the dialog does not end up
    in it.
  - The star of a required label is drawn by the style. The text of the label is now "Name" and not
    "Name \*": tests that look for the star have to look for the label alone. A field of your own
    gets the star with an empty `gt-input-label__required` (`input-label__required` without Vue).

- Updated dependencies
  [[`4265a11`](https://github.com/30Blackbirds/grundtone/commit/4265a11e684ead0ce413d2417f2344a19b477802),
  [`c54d91f`](https://github.com/30Blackbirds/grundtone/commit/c54d91f4aa77590811ebec173eb0f3e4ab757bd2)]:
  - @grundtone/vue@3.30.0
  - @grundtone/design-system@3.30.0

## 3.29.0 - 2026-12-28

### Patch Changes

- [#555](https://github.com/30Blackbirds/grundtone/pull/555)
  [`c6f257b`](https://github.com/30Blackbirds/grundtone/commit/c6f257bbcca7dc329efed170dde27d6711c74565)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTBadge` can be `outlined`: a thin line and no
  fill, for places where a filled badge is too heavy. It works with every variant and keeps the
  size. Without Vue it is the class `.badge--outlined`.
- Updated dependencies
  [[`c6f257b`](https://github.com/30Blackbirds/grundtone/commit/c6f257bbcca7dc329efed170dde27d6711c74565)]:
  - @grundtone/vue@3.29.0
  - @grundtone/design-system@3.29.0

## 3.28.0 - 2026-12-28

### Patch Changes

- [#553](https://github.com/30Blackbirds/grundtone/pull/553)
  [`d55b01e`](https://github.com/30Blackbirds/grundtone/commit/d55b01e1feda51588b929b5aca02d7727825a9da)
  Thanks [@allanasp](https://github.com/allanasp)! - Attributes that are not props now reach the
  control in `GTInput`, `GTSelect`, `GTPasswordInput`, `GTAutocomplete`, `GTAddressInput` and
  `GTCheckbox`, as they do in `GTTextarea`. Before, `pattern`, `minlength`, `form`, `autofocus`,
  `aria-*` and the like landed on the element around the field, where they did nothing. `class`,
  `style`, `hidden`, `inert`, `data-*` and listeners stay where they were.

  An attribute that had no effect before has one now, and tests that look for it on the outer
  element must look at the control.

- Updated dependencies
  [[`d55b01e`](https://github.com/30Blackbirds/grundtone/commit/d55b01e1feda51588b929b5aca02d7727825a9da)]:
  - @grundtone/vue@3.28.0

## 3.27.0 - 2026-12-28

### Patch Changes

- [#551](https://github.com/30Blackbirds/grundtone/pull/551)
  [`aa7ddd4`](https://github.com/30Blackbirds/grundtone/commit/aa7ddd42e838e3f2161a1730df523edc9571dcaa)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTextarea` can offer suggestions while
  writing: with `suggestions`, `@` opens a list of, for example, people to mention. New props
  `suggestions`, `trigger` and `suggestionsLabel`, event `select` and slot `suggestion`.

  Attributes that are not props, such as `maxlength` and `aria-*`, now go to the `<textarea>` and
  not to the element around it. `class`, `style`, `hidden`, `inert`, `data-*` and listeners stay
  where they were.

- Updated dependencies
  [[`aa7ddd4`](https://github.com/30Blackbirds/grundtone/commit/aa7ddd42e838e3f2161a1730df523edc9571dcaa)]:
  - @grundtone/vue@3.27.0

## 3.26.0 - 2026-12-28

### Minor Changes

- [#548](https://github.com/30Blackbirds/grundtone/pull/548)
  [`f5934b1`](https://github.com/30Blackbirds/grundtone/commit/f5934b1724986e406b3f849af8e0320a02929aa2)
  Thanks [@allanasp](https://github.com/allanasp)! - Every field with `required` has a star after
  its label. Until now only `GTSelect`, `GTAutocomplete` and `GTCheckboxGroup` had one. New in
  `GTInput`, `GTTextarea`, `GTPasswordInput`, `GTDateInput`, `GTDatePicker`, `GTOtpInput`,
  `GTFileUpload`, `GTTagInput`, `GTRadioGroup`, `GTCheckbox` and `GTAddressInput`.

  If you write a star in the label yourself, remove it. To have no stars in a form, hide
  `.gt-input-label__required`.

### Patch Changes

- [#549](https://github.com/30Blackbirds/grundtone/pull/549)
  [`9c0303e`](https://github.com/30Blackbirds/grundtone/commit/9c0303ecf430227225022d49b1fc6c64cf73718f)
  Thanks [@allanasp](https://github.com/allanasp)! - `GrundtoneThemeProvider` applies every token
  group of its `theme`: radius, typography, spacing, border widths, shadows, transitions and
  z-index, not only colours. The others were dropped without a warning. Check your theme if it has
  such groups: they take effect now.

  - A single set of overrides, without `light` and `dark`, applies to both modes. Its `colors` still
    apply to light mode only.
  - `createTheme()` accepts `zIndex`, and `ThemeConfig` accepts partial groups such as
    `{ radius: { lg: '0' } }`.

- Updated dependencies
  [[`f5934b1`](https://github.com/30Blackbirds/grundtone/commit/f5934b1724986e406b3f849af8e0320a02929aa2),
  [`9c0303e`](https://github.com/30Blackbirds/grundtone/commit/9c0303ecf430227225022d49b1fc6c64cf73718f),
  [`bead13d`](https://github.com/30Blackbirds/grundtone/commit/bead13dcaef66da064191ed787a4cbc20fe38b2a)]:
  - @grundtone/vue@3.26.0
  - @grundtone/core@3.26.0
  - @grundtone/design-system@3.26.0

## 3.25.0 - 2026-12-28

### Minor Changes

- [#543](https://github.com/30Blackbirds/grundtone/pull/543)
  [`fc1691e`](https://github.com/30Blackbirds/grundtone/commit/fc1691e936390400b644f4070cd2d801a5ed2bfa)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTDateInput`, `GTDatePicker` and `GTSlider`
  have `name`, so a form sends their value.
  - `GTToggle` with `name` now sends `on` with a form while it is on, as a checkbox does. Before,
    `name` sent nothing.
  - `GTCheckbox` has `errorText` and `required`, and `GTToggle` has `helpText` and `errorText`.

### Patch Changes

- [#545](https://github.com/30Blackbirds/grundtone/pull/545)
  [`1bf3734`](https://github.com/30Blackbirds/grundtone/commit/1bf373454c9bf51d8fdbcd5d08460a4d02bc1514)
  Thanks [@allanasp](https://github.com/allanasp)! - - A toast keeps its time in an app that
  switches off all animations, for example with `* { animation-duration: 1ms !important }` for
  reduced motion. It went away at once, or never.
  - An impatient click on a button that works for a while before it closes a dialog no longer
    reaches the page when the dialog closes.
- Updated dependencies
  [[`fc1691e`](https://github.com/30Blackbirds/grundtone/commit/fc1691e936390400b644f4070cd2d801a5ed2bfa),
  [`f30b085`](https://github.com/30Blackbirds/grundtone/commit/f30b08544db27b3e925578eab8acc759969e0965),
  [`1bf3734`](https://github.com/30Blackbirds/grundtone/commit/1bf373454c9bf51d8fdbcd5d08460a4d02bc1514)]:
  - @grundtone/vue@3.25.0
  - @grundtone/design-system@3.25.0

## 3.24.2 - 2026-12-27

### Patch Changes

- Updated dependencies
  [[`524df4d`](https://github.com/30Blackbirds/grundtone/commit/524df4d21d0bf2eeeb8a1dd28c3d67e4aa8a5d8d),
  [`1058ced`](https://github.com/30Blackbirds/grundtone/commit/1058ced148ca1d94ec5b3d95798f34204af77f8c)]:
  - @grundtone/vue@3.24.2
  - @grundtone/design-system@3.24.2

## 3.24.1 - 2026-12-27

### Patch Changes

- Updated dependencies
  [[`5768a24`](https://github.com/30Blackbirds/grundtone/commit/5768a248ea069748814c94b3ced53aa4118187c8)]:
  - @grundtone/vue@3.24.1
  - @grundtone/design-system@3.24.1

## 3.24.0 - 2026-12-27

### Patch Changes

- Updated dependencies
  [[`a0f08b7`](https://github.com/30Blackbirds/grundtone/commit/a0f08b78d03f93ba077d94e85044ac4937fbfd22),
  [`a0f08b7`](https://github.com/30Blackbirds/grundtone/commit/a0f08b78d03f93ba077d94e85044ac4937fbfd22)]:
  - @grundtone/vue@3.24.0

## 3.23.0 - 2026-12-27

### Minor Changes

- [#522](https://github.com/30Blackbirds/grundtone/pull/522)
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)
  Thanks [@allanasp](https://github.com/allanasp)! - New component `GTSkeleton`: a placeholder for
  lines of text, a box or an avatar while content loads.

### Patch Changes

- [#521](https://github.com/30Blackbirds/grundtone/pull/521)
  [`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213)
  Thanks [@allanasp](https://github.com/allanasp)! - The package guides are correct again. The lists
  in `@grundtone/vue` name every component and composable, and the guides say that CSS classes keep
  `gt-` when you rename components.
- Updated dependencies
  [[`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213),
  [`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213),
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f),
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f),
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f),
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)]:
  - @grundtone/core@3.23.0
  - @grundtone/vue@3.23.0
  - @grundtone/design-system@3.23.0
  - @grundtone/utils@3.23.0

## 3.22.1 - 2026-12-27

### Patch Changes

- Updated dependencies
  [[`f504dd5`](https://github.com/30Blackbirds/grundtone/commit/f504dd54106871c59eb07fa1044ac1581c53d8fa)]:
  - @grundtone/vue@3.22.1
  - @grundtone/design-system@3.22.1

## 3.22.0 - 2026-12-27

### Minor Changes

- [#514](https://github.com/30Blackbirds/grundtone/pull/514)
  [`15f0106`](https://github.com/30Blackbirds/grundtone/commit/15f010671fda83ab4228306122ca16aa44b45b2a)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTOtpInput` has `name`, which sends the
  whole code with a form as one value, and `required`, which needs every box filled.
  - A sticky `GTBulkActionBar` in a pane that scrolls by itself inside a `GTModal` is no longer cut
    off at the bottom.

### Patch Changes

- Updated dependencies
  [[`15f0106`](https://github.com/30Blackbirds/grundtone/commit/15f010671fda83ab4228306122ca16aa44b45b2a),
  [`8fdc1b5`](https://github.com/30Blackbirds/grundtone/commit/8fdc1b529745e0c1a9e3348485e693e5832bef49),
  [`2431dc4`](https://github.com/30Blackbirds/grundtone/commit/2431dc49cea47808814b7174a7ad976a65914638)]:
  - @grundtone/vue@3.22.0
  - @grundtone/utils@3.22.0

## 3.21.0 - 2026-12-27

### Minor Changes

- [#512](https://github.com/30Blackbirds/grundtone/pull/512)
  [`5bbd823`](https://github.com/30Blackbirds/grundtone/commit/5bbd8237697911d405df82310bfb0f6c651c6645)
  Thanks [@allanasp](https://github.com/allanasp)! - Controls for editors.

  - New `GTIconButton`: a button with only an icon, whose required `label` is its accessible name
    and its tooltip.
  - `useToast` takes an `action` (`{ label, onClick }`), a button in the toast such as Undo.
    `GTToast` has `actionLabel` and emits `action`.
  - `GTBreadcrumb`: an item with a `value` is a button that emits `select`, for a path that chooses
    something on the same page. `.breadcrumb__link` also works on a `<button>`.
  - `GTTreeView` has `toggleOn`: with `chevron`, choosing a row does not open or close it.
  - `GTTooltip` is as wide as its text, up to 250 px, instead of as narrow as what it sits on, and
    stays inside the window.

### Patch Changes

- Updated dependencies
  [[`5bbd823`](https://github.com/30Blackbirds/grundtone/commit/5bbd8237697911d405df82310bfb0f6c651c6645)]:
  - @grundtone/vue@3.21.0
  - @grundtone/design-system@3.21.0

## 3.20.1 - 2026-12-27

### Patch Changes

- Updated dependencies
  [[`d5e4f78`](https://github.com/30Blackbirds/grundtone/commit/d5e4f78a0cfabf6d7b67fe73c746b65782dcc33d)]:
  - @grundtone/vue@3.20.1

## 3.20.0 - 2026-12-27

### Patch Changes

- Updated dependencies
  [[`9534aa7`](https://github.com/30Blackbirds/grundtone/commit/9534aa7ac9e40e94ca09b1ac47c59b2bae791b67),
  [`c2dc116`](https://github.com/30Blackbirds/grundtone/commit/c2dc116cb1f2a09d120cf8e2b34d5846f1c5f338),
  [`f81ab5f`](https://github.com/30Blackbirds/grundtone/commit/f81ab5f133201d1cbed50e2408606c34e05143f2)]:
  - @grundtone/vue@3.20.0
  - @grundtone/utils@3.20.0
  - @grundtone/design-system@3.20.0

## 3.19.0 - 2026-12-26

### Minor Changes

- [#504](https://github.com/30Blackbirds/grundtone/pull/504)
  [`38543b1`](https://github.com/30Blackbirds/grundtone/commit/38543b1767046e4f26870d7a7f4e6ad8592b6da5)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTagInput` is a field for a list of short
  values such as codes, keywords or addresses. Values are typed or pasted ("da, en" gives two),
  checked one by one with `validate`, limited with `max`, never repeated and kept in order.
  Suggestions are optional.

### Patch Changes

- Updated dependencies
  [[`8155060`](https://github.com/30Blackbirds/grundtone/commit/8155060b340abef28a3a65a2a2416af270b2b09c),
  [`7273751`](https://github.com/30Blackbirds/grundtone/commit/72737517d4e00d1c557c7447ff20b703fcd9c364),
  [`38543b1`](https://github.com/30Blackbirds/grundtone/commit/38543b1767046e4f26870d7a7f4e6ad8592b6da5)]:
  - @grundtone/vue@3.19.0
  - @grundtone/utils@3.19.0

## 3.18.2 - 2026-12-26

### Patch Changes

- Updated dependencies
  [[`94e5d39`](https://github.com/30Blackbirds/grundtone/commit/94e5d396598980995f71772ab14245b2a7b1d281),
  [`57113ab`](https://github.com/30Blackbirds/grundtone/commit/57113abbb8e736a85dbfba36f7232248089f31c4),
  [`f720ad4`](https://github.com/30Blackbirds/grundtone/commit/f720ad4f370e497b4acecbf0d636f442a8420b4a)]:
  - @grundtone/design-system@3.18.2
  - @grundtone/vue@3.18.2
  - @grundtone/core@3.18.2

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

- Updated dependencies
  [[`8bd48c4`](https://github.com/30Blackbirds/grundtone/commit/8bd48c4027bf85bdb5f68d55968aa654282390aa)]:
  - @grundtone/vue@3.18.1
  - @grundtone/utils@3.18.1
  - @grundtone/design-system@3.18.1

## 3.18.0 - 2026-12-26

### Patch Changes

- Updated dependencies
  [[`4bae30c`](https://github.com/30Blackbirds/grundtone/commit/4bae30c3c03d4b261b4f4974ed1fa70609d1b9bf)]:
  - @grundtone/vue@3.18.0

## 3.17.0 - 2026-12-26

### Minor Changes

- [#491](https://github.com/30Blackbirds/grundtone/pull/491)
  [`8d4c530`](https://github.com/30Blackbirds/grundtone/commit/8d4c5307f5e6e7d40fe0915ab74276cc20114d15)
  Thanks [@allanasp](https://github.com/allanasp)! - New `GTCopyBox`: a value to copy and pass on,
  such as a new key or an invitation's link. It has a heading, a value that wraps, a copy button and
  a hint. When the browser refuses the clipboard, the value is selected and the box says what to do.

  New `GTCopyButton`: the button on its own, for a value that is already on the page.

  `GTCodeBlock` says "Could not copy" when the browser refuses the clipboard, where it used to say
  nothing. The text is the new `failedText` prop.

### Patch Changes

- Updated dependencies
  [[`8d4c530`](https://github.com/30Blackbirds/grundtone/commit/8d4c5307f5e6e7d40fe0915ab74276cc20114d15)]:
  - @grundtone/vue@3.17.0

## 3.16.2 - 2026-12-26

### Patch Changes

- Updated dependencies
  [[`1b54ae8`](https://github.com/30Blackbirds/grundtone/commit/1b54ae878045175c10e9a630c6e33b1a3ddeb246),
  [`83295ad`](https://github.com/30Blackbirds/grundtone/commit/83295ad49bc22d95f29f932a19174c069c74cc1e)]:
  - @grundtone/vue@3.16.2

## 3.16.1 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`d6cf77a`](https://github.com/30Blackbirds/grundtone/commit/d6cf77a4ea2e528122b05b06cc9d594e345bb1bd)]:
  - @grundtone/vue@3.16.1
  - @grundtone/utils@3.16.1
  - @grundtone/design-system@3.16.1

## 3.16.0 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`2c1aae3`](https://github.com/30Blackbirds/grundtone/commit/2c1aae3ff915e93b4b42e816b06c5b5e229a32ae)]:
  - @grundtone/vue@3.16.0
  - @grundtone/design-system@3.16.0

## 3.15.0 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`52731e3`](https://github.com/30Blackbirds/grundtone/commit/52731e30c1f5a9432e4e619b762e8037bd4f2395)]:
  - @grundtone/vue@3.15.0
  - @grundtone/design-system@3.15.0

## 3.14.0 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`9cdb9d9`](https://github.com/30Blackbirds/grundtone/commit/9cdb9d94d796541b6a58f45d51554ecd8fc18496)]:
  - @grundtone/vue@3.14.0

## 3.13.1 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`37b4610`](https://github.com/30Blackbirds/grundtone/commit/37b4610996fdedc874bbc51c8a77b0edfb133dae)]:
  - @grundtone/core@3.13.1
  - @grundtone/design-system@3.13.1
  - @grundtone/utils@3.13.1
  - @grundtone/vue@3.13.1

## 3.13.0 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`01bb5ba`](https://github.com/30Blackbirds/grundtone/commit/01bb5bafc4efa71972b73f074749ec48fa0127b0)]:
  - @grundtone/vue@3.13.0
  - @grundtone/design-system@3.13.0

## 3.12.2 - 2026-12-25

### Patch Changes

- [#467](https://github.com/30Blackbirds/grundtone/pull/467)
  [`edff60a`](https://github.com/30Blackbirds/grundtone/commit/edff60a0fff0d70de1655b9f4a32be79161fe7a0)
  Thanks [@allanasp](https://github.com/allanasp)! - Raise the runtime dependencies: Tiptap 3.35.3
  in `@grundtone/vue`, `@nuxt/kit` 4.7.1 in `@grundtone/nuxt` and the MCP SDK 1.32.3 in
  `@grundtone/mcp`. No API changes.
- Updated dependencies
  [[`edff60a`](https://github.com/30Blackbirds/grundtone/commit/edff60a0fff0d70de1655b9f4a32be79161fe7a0),
  [`865e74a`](https://github.com/30Blackbirds/grundtone/commit/865e74a0600858ce29f0b591e5347981ee6e10cf)]:
  - @grundtone/vue@3.12.2

## 3.12.1 - 2026-12-24

### Patch Changes

- Updated dependencies
  [[`d5b7c43`](https://github.com/30Blackbirds/grundtone/commit/d5b7c43ea9e2fdcbdfc289cff0cc70a57482969b)]:
  - @grundtone/vue@3.12.1

## 3.12.0 - 2026-12-23

### Patch Changes

- Updated dependencies
  [[`137818e`](https://github.com/30Blackbirds/grundtone/commit/137818e23c1c4986026a88b47a79ad7c51a3e73f),
  [`059fb85`](https://github.com/30Blackbirds/grundtone/commit/059fb85f69fd35f1af32470ffed710603a44d761)]:
  - @grundtone/icons@3.12.0
  - @grundtone/core@3.12.0
  - @grundtone/design-system@3.12.0
  - @grundtone/vue@3.12.0

## 3.11.1 - 2026-12-23

### Patch Changes

- Updated dependencies
  [[`d33f9c8`](https://github.com/30Blackbirds/grundtone/commit/d33f9c86595d6047027543938df6895ef8d91a52),
  [`394f22d`](https://github.com/30Blackbirds/grundtone/commit/394f22d704bbb513a808fb5bc2471c0464026230)]:
  - @grundtone/design-system@3.11.1
  - @grundtone/vue@3.11.1

## 3.11.0 - 2026-12-23

### Minor Changes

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

- [#451](https://github.com/30Blackbirds/grundtone/pull/451)
  [`4bd5aca`](https://github.com/30Blackbirds/grundtone/commit/4bd5acaeb94c8ec6fb4e3b0d53e26d4c2610e991)
  Thanks [@allanasp](https://github.com/allanasp)! - Tree view and split pane for document and file
  editors:

  - `GTTreeView`: hierarchical list following the WAI-ARIA tree pattern. Nested `items` (`id`,
    `label`, `icon`, `children`, `badge`, `modified`, `favourite`), `v-model:expanded` (array or
    Set) and `v-model:selected`. One tab stop; arrows, Home / End, Enter / Space, `*` and
    type-ahead. Only expanded branches are rendered. Emits `select` and `toggle`. Slot `#actions`
    shows controls for the hovered or focused row beside the tree, outside every treeitem; slot
    `#marker` adds markers to a row's name. All texts are props with English defaults.
  - `GTSplitPane`: two panes with a draggable divider (`role="separator"`), side by side or one
    above the other. `v-model:size` in percent or pixels with limits for both panes, keyboard steps,
    Home / End, Enter to collapse and restore (`collapsible`, `v-model:collapsed`), double-click to
    reset, pointer capture for mouse, touch and pen, `persistKey` for localStorage (read after
    mount, SSR safe) and optional stacking below a width (`stackBelow`).
  - `GTNavLink`: its chevron is now a shared internal component; no visible change.
  - Design system: plain CSS for `.tree-view` and `.split-pane`.
  - Nuxt: the new components are auto-imported.
  - MCP: republished so the catalog includes the new components.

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

- [#448](https://github.com/30Blackbirds/grundtone/pull/448)
  [`804f531`](https://github.com/30Blackbirds/grundtone/commit/804f531d713d2de3b30373d53e3cf537a2988a65)
  Thanks [@allanasp](https://github.com/allanasp)! - Add `GTWeekCalendar`: a day, week and month
  calendar for bookings. Events are placed by time in an IANA time zone with `Intl` only,
  overlapping events sit side by side, and the state (confirmed, pending, held) is shown by look and
  named in the accessible name. Empty slots can be picked by click or Enter/Space, the grid has a
  roving tabindex with arrow keys, and narrow containers get a sideways layout with days as rows.
  All texts are props with English defaults. Events are neutral by default and take their colours
  from `--gt-week-calendar-<state>-<part>` tokens, and `tagShape` picks a pill or square tag chip.
  The Nuxt module registers it and the MCP catalog lists it.

### Patch Changes

- Updated dependencies
  [[`9726c01`](https://github.com/30Blackbirds/grundtone/commit/9726c01d9699cd8ade72c9cbb2893103797bbfc3),
  [`58e7a57`](https://github.com/30Blackbirds/grundtone/commit/58e7a574dad4925976957e008db99df526a7f7fc),
  [`c52700b`](https://github.com/30Blackbirds/grundtone/commit/c52700ba5d68025f8de18ccedb5e8b6f4b66b391),
  [`7986b57`](https://github.com/30Blackbirds/grundtone/commit/7986b57936ac7542217e8e7be557b6d614454eda),
  [`804f531`](https://github.com/30Blackbirds/grundtone/commit/804f531d713d2de3b30373d53e3cf537a2988a65),
  [`4bd5aca`](https://github.com/30Blackbirds/grundtone/commit/4bd5acaeb94c8ec6fb4e3b0d53e26d4c2610e991),
  [`a70bcad`](https://github.com/30Blackbirds/grundtone/commit/a70bcad740c159fd35e06b81c1ede327b946d1ff),
  [`e855bc1`](https://github.com/30Blackbirds/grundtone/commit/e855bc1a70366e66de276f0d0b58cce6a1f4387e),
  [`804f531`](https://github.com/30Blackbirds/grundtone/commit/804f531d713d2de3b30373d53e3cf537a2988a65)]:
  - @grundtone/design-system@3.11.0
  - @grundtone/vue@3.11.0
  - @grundtone/icons@3.11.0
  - @grundtone/utils@3.11.0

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

### Patch Changes

- [#434](https://github.com/30Blackbirds/grundtone/pull/434)
  [`3ff40bb`](https://github.com/30Blackbirds/grundtone/commit/3ff40bb32c362c0859019f9a49ef6f51811d7c84)
  Thanks [@allanasp](https://github.com/allanasp)! - Package READMEs point to the current docs site,
  and the email README no longer names a mail provider.
- Updated dependencies
  [[`3ff40bb`](https://github.com/30Blackbirds/grundtone/commit/3ff40bb32c362c0859019f9a49ef6f51811d7c84),
  [`e9aa6e1`](https://github.com/30Blackbirds/grundtone/commit/e9aa6e1edbf19e747ae26d9f5d5362eddd1e40ad),
  [`93f18bb`](https://github.com/30Blackbirds/grundtone/commit/93f18bb0f2f4ac9df7199ecf2690d060420567e3)]:
  - @grundtone/design-system@3.10.0
  - @grundtone/icons@3.10.0
  - @grundtone/vue@3.10.0
  - @grundtone/utils@3.10.0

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

- [#421](https://github.com/30Blackbirds/grundtone/pull/421)
  [`7a7fbfe`](https://github.com/30Blackbirds/grundtone/commit/7a7fbfe76ca10971f6dbd1dc8fd1afb9603fa014)
  Thanks [@allanasp](https://github.com/allanasp)! - Theme options for windowed apps. Nothing
  changes unless you set them.

  - `data-theme="dark"` or `"light"` on `<html>` now switches every colour token.
  - New optional tokens: `--desk-dot-gap`, `--desk-dot-size`, `--titlebar-stripe-width`,
    `--titlebar-gap-width`, `--titlebar-stripe-offset`, `--titlebar-height`, `--rise-distance` and
    `--rise-duration`.
  - GTModal: `closePosition` and `titleAlign` for the window variant, and `transition="rise"`.
  - GTConfirmDialog takes the same `variant`, `transition`, `closePosition` and `titleAlign`.
  - `provideDialogDefaults()`, `GT_DIALOG_DEFAULTS_KEY` and the Nuxt `dialogDefaults` option set the
    look of every dialog in one place.

### Patch Changes

- Updated dependencies
  [[`f397d70`](https://github.com/30Blackbirds/grundtone/commit/f397d704c136d6bc82f12f9afdd5664e986194b3),
  [`0f2a16b`](https://github.com/30Blackbirds/grundtone/commit/0f2a16ba998e8e827a855e315d9f724e2ab0301a),
  [`63338ea`](https://github.com/30Blackbirds/grundtone/commit/63338ea8498d733907f659400e5f0b301e704012),
  [`7a7fbfe`](https://github.com/30Blackbirds/grundtone/commit/7a7fbfe76ca10971f6dbd1dc8fd1afb9603fa014)]:
  - @grundtone/vue@3.9.0
  - @grundtone/design-system@3.9.0
  - @grundtone/core@3.9.0
  - @grundtone/icons@3.9.0
  - @grundtone/utils@3.9.0

## 3.8.1 - 2026-12-21

### Patch Changes

- Updated dependencies
  [[`790e9e9`](https://github.com/30Blackbirds/grundtone/commit/790e9e99be526a4f38e502e34e07438ddb387f88),
  [`d7cb6c5`](https://github.com/30Blackbirds/grundtone/commit/d7cb6c5919334b1370d1352a96d7fc63b07f9c20)]:
  - @grundtone/vue@3.8.1
  - @grundtone/design-system@3.8.1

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

- [#414](https://github.com/30Blackbirds/grundtone/pull/414)
  [`a3c5d2f`](https://github.com/30Blackbirds/grundtone/commit/a3c5d2f3cf6f1271985378cd6fccb55f937518f8)
  Thanks [@allanasp](https://github.com/allanasp)! - Empty states, table loading and in-place
  editing, and a smaller, debounced search field:

  - `GTEmptyState`: "nothing here yet" with `title`, `text`, a decorative `icon`, `headingLevel` and
    a default slot for an action. `live` opts in to `role="status"` for states that appear after a
    filter or a search.
  - `GTTable` `loading` (+ `skeletonRows`, default 5, and `loadingLabel`, default `Indlæser…`):
    placeholder rows with the same columns, headers kept, `aria-busy` on the table and a polite
    announcement.
  - `GTTable` `emptyText` and `#empty` slot: one row across all columns when `rows` is empty. Tables
    without either render as before.
  - `GTTable` editable cells: `editable: true` on a column opens a text input (or the `#edit-{key}`
    slot) on click, Enter or F2. Enter saves and emits `edit` with
    `{ row, rowIndex, column, value, previousValue, fail }`; `fail(message)` reopens the cell with
    an accessible error. Escape cancels; focus returns to the cell. New labels `editHint` and
    `editLabel` (Danish defaults).
  - `GTSearchField` `size="sm"` and `debounce` (ms, default 0): `update:modelValue` waits for a
    pause in typing; submitting and clearing emit at once.
  - `useDebouncedRef(source, ms)`: a copy of a ref that follows it after a pause, built on
    `debounce` from `@grundtone/utils`.
  - Design system: plain CSS for `.empty-state`, table placeholder, empty and editing classes, and
    `.search-field--sm`, all on existing tokens.
  - Nuxt: `GTEmptyState` and `useDebouncedRef` are auto-imported.
  - MCP: republished so the catalog includes the new component and props.

### Patch Changes

- Updated dependencies
  [[`69c1d91`](https://github.com/30Blackbirds/grundtone/commit/69c1d91396ff2359e9b486af4ee0d71d05d9ab39),
  [`4cc54ab`](https://github.com/30Blackbirds/grundtone/commit/4cc54ab64b9dd27f3ff6dbe10989458cd253afbe),
  [`56f2ec4`](https://github.com/30Blackbirds/grundtone/commit/56f2ec43b367827be6d65a39e24d012134477e2b),
  [`a3c5d2f`](https://github.com/30Blackbirds/grundtone/commit/a3c5d2f3cf6f1271985378cd6fccb55f937518f8)]:
  - @grundtone/vue@3.8.0
  - @grundtone/design-system@3.8.0
  - @grundtone/utils@3.8.0
  - @grundtone/core@3.8.0

## 3.7.0 - 2026-12-21

### Minor Changes

- [#410](https://github.com/30Blackbirds/grundtone/pull/410)
  [`b4319f7`](https://github.com/30Blackbirds/grundtone/commit/b4319f70c05b4c5d726d4522af5debbc845447c4)
  Thanks [@allanasp](https://github.com/allanasp)! - Building blocks for an application shell:

  - `GTOverflowMenu`: `#trigger` slot (the trigger stays the menu button), `groups` with visible
    labels (`role="group"`) and separators, per-item `icon`, `hint` and `hintLabel`, a `#footer`
    slot outside the menu, and `href` items that are real links (`target`, `rel`, `mailto:`) while
    still emitting `select`; `rel="noopener noreferrer"` is set for `target="_blank"`. An open menu
    keeps Escape to itself. `items` works as before.
  - `GTModal`: `variant="window"` (the window card's frame and title bar, from shared mixins),
    `size` (`sm`, `md` default, `lg`, `full`), `#titlebar` slot, `initialFocus`. Escape stops at the
    modal that handles it, so stacked layers close one at a time. A modal that mounts open now gets
    its focus trap and scroll lock.
  - `GTKbd`: keycaps for a key combination with platform labels (⌘ / Ctrl), SSR-safe, readable
    accessible name.
  - `GTCommandPalette`: combobox with a grouped listbox in a modal, built-in or caller filtering,
    loading, error and empty states, key hints, `#item-trailing` slot; `useCommandPaletteShortcut`
    for ⌘K / Ctrl+K.
  - Design system: plain CSS for `.kbd`, `.command-palette`, the new overflow-menu parts and the
    modal sizes and window variant; `window-frame`, `window-titlebar` and `window-title` mixins.
  - Nuxt: the new components and composable are auto-imported.
  - MCP: republished so the catalog includes the new components; tests guard the catalog.

### Patch Changes

- Updated dependencies
  [[`3e7fcf8`](https://github.com/30Blackbirds/grundtone/commit/3e7fcf88f44b36a461c9a757a296f006286de35d),
  [`b4319f7`](https://github.com/30Blackbirds/grundtone/commit/b4319f70c05b4c5d726d4522af5debbc845447c4),
  [`785c03d`](https://github.com/30Blackbirds/grundtone/commit/785c03df6cfa6ad96777b07a591dfa70182f2ea5)]:
  - @grundtone/icons@3.7.0
  - @grundtone/vue@3.7.0
  - @grundtone/design-system@3.7.0
  - @grundtone/utils@3.7.0

## 3.6.1 - 2026-12-20

### Patch Changes

- [#401](https://github.com/30Blackbirds/grundtone/pull/401)
  [`41601ef`](https://github.com/30Blackbirds/grundtone/commit/41601ef8a3f4b8187f97bb0bd5c194041d2041c4)
  Thanks [@allanasp](https://github.com/allanasp)! - - GTCard `variant="window"` now renders its
  body as normal body text (base font size and the `text` colour) instead of the small, muted
  description style. Other variants are unchanged.
  - GTAppShell's skip link now has visible-on-focus text, so it has an accessible name. The text
    defaults to "Spring til indhold" and can be changed with the new `skipLinkLabel` prop.
  - GTRadioGroup no longer puts `aria-required` on its `<fieldset>`, where it is not allowed.
    `required` is now set on the radio inputs.
  - GTCheckboxGroup no longer puts `aria-required` on its `<fieldset>` either. A required group now
    shows a `*` in the legend and adds screen-reader text, set with the new `requiredLabel` prop
    (default "mindst én skal vælges"). `required` is not set on each checkbox, since "at least one"
    cannot be expressed that way.
  - The `@grundtone/nuxt` `theme` module option is typed as `Theme`, so the result of
    `createTheme()` can be passed without a cast.
- Updated dependencies
  [[`41601ef`](https://github.com/30Blackbirds/grundtone/commit/41601ef8a3f4b8187f97bb0bd5c194041d2041c4)]:
  - @grundtone/vue@3.6.1
  - @grundtone/design-system@3.6.1

## 3.6.0 - 2026-12-19

### Patch Changes

- [#398](https://github.com/30Blackbirds/grundtone/pull/398)
  [`0d1bc55`](https://github.com/30Blackbirds/grundtone/commit/0d1bc55ebe1abe641f8f71ab8d0ebf0c650cd66c)
  Thanks [@allanasp](https://github.com/allanasp)! - Register the runtime theme plugin. The module
  never called `addPlugin`, so the `grundtone.theme` option in `nuxt.config` had no effect. The
  plugin now runs client-only when a theme is configured, applies the light or dark theme for the
  system mode, and follows system mode changes. The server render keeps the static design-system
  defaults until hydration.
- Updated dependencies
  [[`9f15bc6`](https://github.com/30Blackbirds/grundtone/commit/9f15bc622b9ff3cf602804bdf51ce15fb09e6157)]:
  - @grundtone/core@3.6.0
  - @grundtone/design-system@3.6.0
  - @grundtone/vue@3.6.0
  - @grundtone/utils@3.6.0

## 3.5.0 - 2026-12-19

### Minor Changes

- [#396](https://github.com/30Blackbirds/grundtone/pull/396)
  [`851f2a7`](https://github.com/30Blackbirds/grundtone/commit/851f2a7d086f25ac4bbcbd511e42f94bc3cdb91e)
  Thanks [@allanasp](https://github.com/allanasp)! - New components and additions for admin-style
  apps:

  - `GTAvatar`: photo or initials, `xs`–`xl`, circle or square, falls back to initials when the
    photo fails, `decorative` for use next to a visible name.
  - `GTNavLink` and `GTNavList`: side-navigation item with icon, `current` (`aria-current="page"`),
    unread `dot` with screen-reader text, router support through `as` + `to`, and nested sub-items
    that expand and collapse with an accessible toggle.
  - `GTCountdown`: m:ss countdown from `seconds` or to `until`, emits `done`, a polite live region
    that announces at the start, at intervals and at zero (not every second), slot wording, SSR
    safe.
  - `GTCheckList`: can / cannot list with check and cross icons and overridable screen-reader
    prefixes (`Kan` / `Kan ikke`).
  - `GTDivider`: horizontal rule with an optional readable centred label and spacing sizes.
  - `GTButton`: new `link` variant that looks like a text link and stays a button, or an anchor
    through `as`.
  - `GTOverflowMenu` items take optional `description`, `avatar`, `current` and `dot`, so the menu
    can be used as a switcher. Existing items render as before.
  - Design system: plain CSS for `.avatar`, `.divider`, `.check-list`, `.nav-list` / `.nav-link` and
    the richer overflow-menu items.
  - Nuxt: the new components are auto-imported.
  - MCP: republished so the catalog includes the new components; tests guard the catalog.

### Patch Changes

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.
- Updated dependencies
  [[`851f2a7`](https://github.com/30Blackbirds/grundtone/commit/851f2a7d086f25ac4bbcbd511e42f94bc3cdb91e),
  [`a94d29e`](https://github.com/30Blackbirds/grundtone/commit/a94d29ed36b8ae4e1ccc87055ea9bf40d0f19583),
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f),
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5),
  [`34f540a`](https://github.com/30Blackbirds/grundtone/commit/34f540aca999165d40cab76d5db786a1ed072c67)]:
  - @grundtone/vue@3.5.0
  - @grundtone/design-system@3.5.0
  - @grundtone/core@3.5.0
  - @grundtone/utils@3.5.0
  - @grundtone/icons@3.5.0

## 3.4.0 - 2026-11-12

### Patch Changes

- Updated dependencies
  [[`2410742`](https://github.com/KlangHaus/grundtone/commit/241074255f211542906529b7640f4b823c4cf2ab),
  [`20b6e0b`](https://github.com/KlangHaus/grundtone/commit/20b6e0ba3f82828da198071516732ad935b040dd),
  [`cf2dfbf`](https://github.com/KlangHaus/grundtone/commit/cf2dfbfe3ce3a00025e43efc88bff2f2841b3c32)]:
  - @grundtone/vue@3.4.0
  - @grundtone/design-system@3.4.0

## 3.3.3 - 2026-11-08

### Patch Changes

- Updated dependencies
  [[`c275bd9`](https://github.com/KlangHaus/grundtone/commit/c275bd9fab150e8a48501eeec1bbf3ab8d8cfbfc)]:
  - @grundtone/vue@3.3.3

## 3.3.2 - 2026-11-07

### Patch Changes

- [#310](https://github.com/KlangHaus/grundtone/pull/310)
  [`a0238ca`](https://github.com/KlangHaus/grundtone/commit/a0238ca64b9c1870b5d1bd70034e3c2302600381)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - Raise dependency ranges:
  `@grundtone/mcp` now requires `@modelcontextprotocol/sdk` ^1.32.2 (was ^1.18.0), and
  `@grundtone/nuxt` now requires `@nuxt/kit` ^4.6.4 (was ^4.6.2) and builds and tests against Nuxt
  4.6.4.

## 3.3.1 - 2026-11-06

### Patch Changes

- [#301](https://github.com/KlangHaus/grundtone/pull/301)
  [`53420e6`](https://github.com/KlangHaus/grundtone/commit/53420e686198ef5bc0191e6e64772cd0deaf5dd7)
  Thanks [@allanasp](https://github.com/allanasp)! - Build and test against Nuxt 4.6.3, which fixes
  GHSA-9v7c-q64q-vv33 and three dev-server advisories (GHSA-3xf4-9g3c-4h4w, GHSA-648h-gw55-m2g7,
  GHSA-x287-wcfc-q46c).
- Updated dependencies
  [[`814b244`](https://github.com/KlangHaus/grundtone/commit/814b244066af81a3bcca4d42135cc70432a4deaa)]:
  - @grundtone/vue@3.3.1

## 3.3.0 - 2026-10-22

### Patch Changes

- [#279](https://github.com/KlangHaus/grundtone/pull/279)
  [`24b1505`](https://github.com/KlangHaus/grundtone/commit/24b1505280ab18129d64788a1631497fa9b55f1b)
  Thanks [@allanasp](https://github.com/allanasp)! - Require `@nuxt/kit` ^4.6.2. Nuxt 4.6.2 fixes
  GHSA-vjh5-4x84-xrqp (server-side route rules), GHSA-jjm6-p2m9-9w4x (incomplete `javascript:` URL
  fix) and GHSA-xfq5-w38q-pc2x (server islands render `useHeadSafe` input unsanitised), all
  published 2026-10-22.
- Updated dependencies
  [[`14e10ed`](https://github.com/KlangHaus/grundtone/commit/14e10ed26e95996f1f2d3e2c06b5cf5947b36412),
  [`af12912`](https://github.com/KlangHaus/grundtone/commit/af12912f21ca0861a03080b64470759776cb6d61),
  [`4ad6655`](https://github.com/KlangHaus/grundtone/commit/4ad665541a6740a7423c0b63413b8cb1b8a84966)]:
  - @grundtone/core@3.3.0
  - @grundtone/icons@3.3.0
  - @grundtone/utils@3.3.0
  - @grundtone/vue@3.3.0
  - @grundtone/design-system@3.3.0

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
  - @grundtone/design-system@3.2.3
  - @grundtone/core@3.2.3
  - @grundtone/icons@3.2.3
  - @grundtone/utils@3.2.3
  - @grundtone/vue@3.2.3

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
  - @grundtone/design-system@3.2.2
  - @grundtone/icons@3.2.2
  - @grundtone/utils@3.2.2
  - @grundtone/vue@3.2.2

## 3.2.1 - 2026-09-20

### Patch Changes

- [#211](https://github.com/KlangHaus/grundtone/pull/211)
  [`f5ec104`](https://github.com/KlangHaus/grundtone/commit/f5ec104bef461338cef4a204350cb78a403e5819)
  Thanks [@allanasp](https://github.com/allanasp)! - Declare `@grundtone/utils` as a dependency, so
  the auto-imported validators reach consumers.

  The module registers `required`, `email`, `cpr`, `cvr` and the other validators
  `from: '@grundtone/utils'`, but declared no dependency on that package. Nuxt resolves an
  auto-import's `from` against the consumer's module directories, and when it cannot, it skips the
  import **silently**: a build printed
  `[NUXT_B6005] Could not resolve @grundtone/utils used by the auto-import required` on stdout and
  stayed green. Measured on the test fixture: 1 occurrence before this change, 0 after. The
  workspace playground could not have shown it, because it declares `@grundtone/utils` itself.

- Updated dependencies
  [[`5cf1dca`](https://github.com/KlangHaus/grundtone/commit/5cf1dca9d1f096d7bd082d17ef62fcb816c6b9d5)]:
  - @grundtone/vue@3.2.1

## 3.2.0 - 2026-09-19

### Minor Changes

- [#205](https://github.com/KlangHaus/grundtone/pull/205)
  [`97e4bb9`](https://github.com/KlangHaus/grundtone/commit/97e4bb9b100dbe8ca98a71e52012ee9bc28c3005)
  Thanks [@allanasp](https://github.com/allanasp)! - The module now also injects
  `@grundtone/design-system/fonts.css`, so Nuxt apps load the self-hosted IBM Plex fonts without any
  configuration.

### Patch Changes

- [#206](https://github.com/KlangHaus/grundtone/pull/206)
  [`c7baa0b`](https://github.com/KlangHaus/grundtone/commit/c7baa0b2e00b156a53c47ff49778f5e0fa1c2d52)
  Thanks [@allanasp](https://github.com/allanasp)! - **Components and composables are registered
  from `@grundtone/vue` itself, not from its `src/` folder.** Two measured defects came out of the
  old directory scan:

  - `@grundtone/vue` publishes only `dist` and `scss` (3.1.0 ships 0 `src` files; 2.23.3 shipped
    255), so `../../vue/src/...` does not exist in an installed package.
  - A component loaded from `src` and a consumer's own `import { useToast } from '@grundtone/vue'`
    were two module instances. `useToast` keeps its state in a module-level `reactive`, so the toast
    container read one state while the app wrote the other — the toast never appeared, and nothing
    errored.

  Component names are unchanged (all 56, `prefix` still applies), and `GT_ICON_REGISTRY_KEY`, the
  composables and the `@grundtone/utils` validators are auto-imported as before.

- Updated dependencies
  [[`90bc07d`](https://github.com/KlangHaus/grundtone/commit/90bc07df2e7cdff7368a692fdd60f354da5445d2),
  [`97e4bb9`](https://github.com/KlangHaus/grundtone/commit/97e4bb9b100dbe8ca98a71e52012ee9bc28c3005),
  [`97e4bb9`](https://github.com/KlangHaus/grundtone/commit/97e4bb9b100dbe8ca98a71e52012ee9bc28c3005),
  [`52fc360`](https://github.com/KlangHaus/grundtone/commit/52fc360c7a1b0ab8bf7982f8695ca519288b9502)]:
  - @grundtone/core@3.2.0
  - @grundtone/design-system@3.2.0
  - @grundtone/icons@3.2.0
  - @grundtone/vue@3.2.0

## 3.1.0 - 2026-08-30

### Patch Changes

- Updated dependencies
  [[`bef6db7`](https://github.com/KlangHaus/grundtone/commit/bef6db7da98a0600d64de2055525876c44c34096),
  [`b2a5085`](https://github.com/KlangHaus/grundtone/commit/b2a5085c7a2094c7585e980b5b22a022dc1ca492)]:
  - @grundtone/vue@3.1.0
  - @grundtone/design-system@3.1.0

## 3.0.1 - 2026-08-28

### Patch Changes

- Updated dependencies
  [[`539ca9c`](https://github.com/KlangHaus/grundtone/commit/539ca9c312f8b683fc7be09212e7c10d0a6eeee1)]:
  - @grundtone/vue@3.0.1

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
  - @grundtone/icons@3.0.0
  - @grundtone/design-system@3.0.0
  - @grundtone/vue@3.0.0

## 2.15.0 - 2026-07-13

### Patch Changes

- Updated dependencies [366ae17]
  - @grundtone/design-system@2.15.0
  - @grundtone/vue@2.15.0

## 2.14.0 - 2026-07-13

### Patch Changes

- Updated dependencies [7e77c0b]
  - @grundtone/design-system@2.14.0
  - @grundtone/vue@2.14.0

## 2.13.0 - 2026-07-13

### Patch Changes

- Updated dependencies [dbd9c2c]
  - @grundtone/design-system@2.13.0
  - @grundtone/vue@2.13.0

## 2.12.0 - 2026-03-22

### Patch Changes

- Updated dependencies
  [[`fc456bf`](https://github.com/grundtone/grundtone/commit/fc456bfc25e1263f3fc19140f8108698072c269d)]:
  - @grundtone/design-system@2.12.0
  - @grundtone/vue@2.12.0
  - @grundtone/icons@2.2.0

## 2.11.0 - 2026-03-22

### Patch Changes

- Updated dependencies
  [[`c37762e`](https://github.com/grundtone/grundtone/commit/c37762e4ae7944dffc13d04de43a5b0ba83fcf32)]:
  - @grundtone/design-system@2.11.0
  - @grundtone/vue@2.11.0

## 2.10.0 - 2026-03-22

### Patch Changes

- Updated dependencies
  [[`200846b`](https://github.com/grundtone/grundtone/commit/200846b19a450ca48fc97919cf858989483c4318)]:
  - @grundtone/design-system@2.10.0
  - @grundtone/vue@2.10.0

## 2.9.1 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`009ab18`](https://github.com/grundtone/grundtone/commit/009ab18cbff1652f5b42665bfcc7bc37a4e310b7)]:
  - @grundtone/vue@2.9.1
  - @grundtone/icons@2.1.2

## 2.9.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`efee6cf`](https://github.com/grundtone/grundtone/commit/efee6cfe57c2ec6f038bd2ddc7bd7004a71e2a67)]:
  - @grundtone/design-system@2.9.0
  - @grundtone/vue@2.9.0
  - @grundtone/icons@2.1.1

## 2.8.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`ccb6a4e`](https://github.com/grundtone/grundtone/commit/ccb6a4e5833b18115cf520ef625c802ed55c42ba),
  [`8fc757a`](https://github.com/grundtone/grundtone/commit/8fc757a37e5cb862f4d6c48b8a1271088535ff6d),
  [`9cf5217`](https://github.com/grundtone/grundtone/commit/9cf52174c298cab51259a2ca948523eef26a1516)]:
  - @grundtone/design-system@2.8.0
  - @grundtone/vue@2.8.0

## 2.7.1 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`f41cfa6`](https://github.com/grundtone/grundtone/commit/f41cfa697d66f842719621865c8ddafe96cf3b25)]:
  - @grundtone/design-system@2.7.1
  - @grundtone/vue@2.7.1

## 2.7.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`98a30f3`](https://github.com/grundtone/grundtone/commit/98a30f3c7786ac7425b5249740cb22e351874f16)]:
  - @grundtone/design-system@2.7.0
  - @grundtone/vue@2.7.0

## 2.6.1 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`fd7b9e7`](https://github.com/grundtone/grundtone/commit/fd7b9e736af8c3b2964a8bb9089c55583c18f1ae)]:
  - @grundtone/design-system@2.6.1
  - @grundtone/vue@2.6.1

## 2.6.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`a8f16af`](https://github.com/grundtone/grundtone/commit/a8f16af2101e8fddec6e5e7e08cf287ca76937f4)]:
  - @grundtone/vue@2.6.0
  - @grundtone/design-system@2.6.0

## 2.5.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`47eec5f`](https://github.com/grundtone/grundtone/commit/47eec5f72d7299faf3b97bfc32513d6df4ff9ea4)]:
  - @grundtone/vue@2.5.0
  - @grundtone/design-system@2.5.0

## 2.4.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`b24dbd9`](https://github.com/grundtone/grundtone/commit/b24dbd9a10bf80685d571ab69ff40ec1098fc9a6)]:
  - @grundtone/vue@2.4.0
  - @grundtone/design-system@2.4.0

## 2.3.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`f155ea5`](https://github.com/grundtone/grundtone/commit/f155ea5b91ab9e7393a96dc3654aa92b46210db5)]:
  - @grundtone/vue@2.3.0
  - @grundtone/design-system@2.3.0

## 2.2.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`d087e51`](https://github.com/grundtone/grundtone/commit/d087e51106acb475d92a51e063ce540a0ea41d47)]:
  - @grundtone/vue@2.2.0
  - @grundtone/design-system@2.2.0

## 2.1.0 - 2026-03-21

### Patch Changes

- [`c7e2fbe`](https://github.com/grundtone/grundtone/commit/c7e2fbed5d370449cb61e92b3bcade97897e0581)
  Thanks [@allanasp](https://github.com/allanasp)! - Nuxt module now auto-injects design-system CSS.
  Add @grundtone/core and @grundtone/design-system as dependencies. Fix Sass if() deprecation
  warnings in accessibility module.
- Updated dependencies
  [[`36758db`](https://github.com/grundtone/grundtone/commit/36758db0b2b3823e5a71e5bc7b14ed80b7ee4a25),
  [`1e90785`](https://github.com/grundtone/grundtone/commit/1e90785ab0b0ad5df1437a1b87e15db602582cd6),
  [`33219d3`](https://github.com/grundtone/grundtone/commit/33219d309b4ad6f56df0f02083a5730f5543a1d4),
  [`fe730ff`](https://github.com/grundtone/grundtone/commit/fe730ff700a9801f6985aa326d899fdb03e0f88f),
  [`c7e2fbe`](https://github.com/grundtone/grundtone/commit/c7e2fbed5d370449cb61e92b3bcade97897e0581)]:
  - @grundtone/design-system@2.1.0
  - @grundtone/vue@2.1.0
  - @grundtone/icons@2.1.0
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
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`8e5f24b`](https://github.com/grundtone/grundtone/commit/8e5f24b04c6bf8807069caa8ebc941584f165c31),
  [`434dbb6`](https://github.com/grundtone/grundtone/commit/434dbb6db98a36b64448b1a6064b8c86cd2e39c5),
  [`995f630`](https://github.com/grundtone/grundtone/commit/995f63062cd9dbb030b148d6d9a5f8b6e026fd20),
  [`7ed86fa`](https://github.com/grundtone/grundtone/commit/7ed86facc17a308f5532ff235fad5d94a37b044c)]:
  - @grundtone/vue@2.0.0
  - @grundtone/composables@2.0.0

## 1.0.0 - 2025-12-31

### Major Changes

- [`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)
  Thanks [@allanasp](https://github.com/allanasp)! - Initial release of Grundtone design system with
  grid system, design tokens, Vue 3 components, and Nuxt module

### Patch Changes

- Updated dependencies
  [[`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)]:
  - @grundtone/composables@1.0.0
  - @grundtone/vue@1.0.0
