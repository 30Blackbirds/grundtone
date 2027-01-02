# @grundtone/vue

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
  - @grundtone/design-system@3.45.0

## 3.44.0 - 2027-01-01

### Minor Changes

- [#605](https://github.com/30Blackbirds/grundtone/pull/605)
  [`6cdd691`](https://github.com/30Blackbirds/grundtone/commit/6cdd6919333d573f9015350bb93841080eca479c)
  Thanks [@allanasp](https://github.com/allanasp)! - Small options for the code block, stepper and
  tabs, and a fix for the texts of the bar chart.

  - `GTCodeBlock`: `wrap` lets long lines go to the next line, for a prompt or a message.
  - `GTStepper` with `expanded`: `beside` puts the content of a step to the right of its label where
    there is room, the `info` slot is under the label, and the `mark` slot takes the place of the
    dot. The design system has `.stepper--beside` and `.stepper__mark`.
  - `GTTabs`: `controlsNowrap` keeps what is in the `controls` slot on one line, and
    `--gt-tabs-tab-padding` sets the space round the text of a segment, also in the design system.
    Tabs with `controls` in a taller box now leave the spare height under the panel, instead of
    sharing it between the rows.
  - `GTBarChart`: more than five texts are thinned to what there is room for, also when some bars
    have none.

### Patch Changes

- Updated dependencies
  [[`6cdd691`](https://github.com/30Blackbirds/grundtone/commit/6cdd6919333d573f9015350bb93841080eca479c)]:
  - @grundtone/design-system@3.44.0

## 3.43.1 - 2027-01-01

### Patch Changes

- [#602](https://github.com/30Blackbirds/grundtone/pull/602)
  [`634c141`](https://github.com/30Blackbirds/grundtone/commit/634c1417d2b426c52f716ecb85c05a9becde55cf)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTAutocomplete` no longer leaves a timer
  running when it is removed from the page just after losing focus.

## 3.43.0 - 2026-12-31

### Minor Changes

- [#599](https://github.com/30Blackbirds/grundtone/pull/599)
  [`fe86867`](https://github.com/30Blackbirds/grundtone/commit/fe86867965bedd9e285013e46a8edb8333287424)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTCodeBlock` emits `copied` and `failed`. A
  long label wraps instead of pushing the copy button out, and the code scrolls when the block has a
  height
  - `GTCard` has an `icon` slot before the title (`.card__heading` and `.card__icon`)
  - `GTStepper` has `expanded`: all steps open under each other, each with a mark for done and a
    `step` slot (`.stepper--expanded`)
  - `GTTabs` has `fit`, segments only as wide as their text (`.tabs--fit`), and a `controls` slot
    beside the list that goes under it when there is no room
  - `GTTable` has `fitLabels`: the labels of stacked rows are as wide as the longest of them
    (`.table-wrapper--fit-labels`)
  - `GTAvatar` has `unknown`: a question mark in a dashed frame (`.avatar--unknown`)

### Patch Changes

- Updated dependencies
  [[`fe86867`](https://github.com/30Blackbirds/grundtone/commit/fe86867965bedd9e285013e46a8edb8333287424)]:
  - @grundtone/design-system@3.43.0

## 3.42.0 - 2026-12-31

### Minor Changes

- [#596](https://github.com/30Blackbirds/grundtone/pull/596)
  [`10c59bd`](https://github.com/30Blackbirds/grundtone/commit/10c59bd28023ba3c9bf8f0d7a93364eb875d5a74)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTSearchField` and `GTSlider` emit `focus`
  when they are entered and `blur` when they are left, as the other fields do. Moving between their
  own parts emits nothing
  - `GTFileUpload` and `.file-upload__dropzone`: the drop zone shows when the keyboard has reached
    it
  - `GTDatePicker`: the calendar has a name for screen readers, the label and the month it shows
  - `GTWeekCalendar`: the column with the hours has a header for screen readers, "Time". Change it
    with `labels.hours`

### Patch Changes

- Updated dependencies
  [[`10c59bd`](https://github.com/30Blackbirds/grundtone/commit/10c59bd28023ba3c9bf8f0d7a93364eb875d5a74)]:
  - @grundtone/design-system@3.42.0

## 3.41.0 - 2026-12-31

### Minor Changes

- [#593](https://github.com/30Blackbirds/grundtone/pull/593)
  [`22fb2ae`](https://github.com/30Blackbirds/grundtone/commit/22fb2aebaf8dec2f800a1184047030aa4d79af5e)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTTable` and `.table-wrapper--responsive`:
  set `--gt-table-label-width` to choose the width of the labels in stacked rows, so that long
  values get more room. The default is 35 %, as before

### Patch Changes

- Updated dependencies
  [[`22fb2ae`](https://github.com/30Blackbirds/grundtone/commit/22fb2aebaf8dec2f800a1184047030aa4d79af5e)]:
  - @grundtone/design-system@3.41.0

## 3.40.0 - 2026-12-30

### Minor Changes

- [#590](https://github.com/30Blackbirds/grundtone/pull/590)
  [`32caf0c`](https://github.com/30Blackbirds/grundtone/commit/32caf0ca2ac31f589bcec8b6f4e7fbe6cf9065cc)
  Thanks [@allanasp](https://github.com/allanasp)! - - New `GTBarChart`: one series of bars, for
  example one per day, without a chart library. One bar can stand out, the value shows on hover and
  with the arrow keys, and screen readers get a table. A day with nothing is a thin line, and a text
  says so when all are zero

- [#589](https://github.com/30Blackbirds/grundtone/pull/589)
  [`fa7640c`](https://github.com/30Blackbirds/grundtone/commit/fa7640c10f7d14f662189d18967b4f5d7c1d95dc)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTWeekCalendar`: in a narrow container the
  day view keeps its hours downwards and fits the width. Before, it turned sideways and scrolled, as
  the week view still does
  - `GTNavLink`: `:collapsible="false"` shows the sub-items always, without a button. Without `href`
    and `to` the item is a heading that names them
  - `GTFileUpload`: `compact` has a button in place of the drop zone, with its text in `button-text`

### Patch Changes

- Updated dependencies
  [[`fa7640c`](https://github.com/30Blackbirds/grundtone/commit/fa7640c10f7d14f662189d18967b4f5d7c1d95dc)]:
  - @grundtone/design-system@3.40.0

## 3.39.0 - 2026-12-30

### Minor Changes

- [#587](https://github.com/30Blackbirds/grundtone/pull/587)
  [`648f5d0`](https://github.com/30Blackbirds/grundtone/commit/648f5d0d4f4e945dab3b1e426d33a3757fea5cf7)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTAutocomplete`, and `GTItemPicker` with
  `compact`: "No results" and "Searching…" are read out, and no longer inside an empty list. A click
  opens a closed list again. The description of the active suggestion has the colour of its row
  - `GTItemPicker` with `compact`: `clear-label`, `aria-required` also with one chosen, everything
    is offered again after Escape, and "The first 20 of 80" leaves out what is chosen already
  - `GTTable`: a `footer` slot under the rows. In stacked rows the values are left-aligned in one
    line, and a label with `labelHidden` is no longer shown
  - `GTOverflowMenu`: a table, or another box that scrolls, no longer cuts the menu off
  - `GTIconButton`: no pressed look when `unstyled`
  - `GTInput`, `GTSelect`, `GTSearchField` and the other one-line fields in size `sm` are as high as
    a small button, 3.5px lower than before

### Patch Changes

- Updated dependencies
  [[`648f5d0`](https://github.com/30Blackbirds/grundtone/commit/648f5d0d4f4e945dab3b1e426d33a3757fea5cf7)]:
  - @grundtone/design-system@3.39.0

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

### Patch Changes

- Updated dependencies
  [[`41fed59`](https://github.com/30Blackbirds/grundtone/commit/41fed59a440094d2a066d472b5c51fe4b058d26b)]:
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

## 3.36.0 - 2026-12-30

### Minor Changes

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

### Patch Changes

- Updated dependencies
  [[`bec1b60`](https://github.com/30Blackbirds/grundtone/commit/bec1b6059397349fb526abab4ca8a43f39dd6c80),
  [`b8788d6`](https://github.com/30Blackbirds/grundtone/commit/b8788d622fce1e3df075766f94bb34f63dd5ec70)]:
  - @grundtone/design-system@3.36.0

## 3.35.2 - 2026-12-30

### Patch Changes

- [#576](https://github.com/30Blackbirds/grundtone/pull/576)
  [`2513ed1`](https://github.com/30Blackbirds/grundtone/commit/2513ed1a289a255d5cf8eb09a07043dc5c32362e)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTFileUpload` with `uploads` no longer shows
  a chosen file twice. `uploads` replaces its own file list, and `change` carries only the files
  just chosen, so an app that uploads them on `change` does not send the earlier ones again. Without
  `uploads`, `change` still carries every listed file.
  - `GTFileUpload` no longer emits `change` when every chosen file was refused for its size.
  - The title of `GTDetails`, "show all" in `GTAccordion` and the `link` button keep their colour on
    hover and show it with the underline. They turned to `primary-dark`, which is too dark to read
    in some dark themes. The same goes for `.details__summary` and `.accordion__toggle-all`.
- Updated dependencies
  [[`2513ed1`](https://github.com/30Blackbirds/grundtone/commit/2513ed1a289a255d5cf8eb09a07043dc5c32362e)]:
  - @grundtone/design-system@3.35.2

## 3.35.1 - 2026-12-29

### Patch Changes

- [#574](https://github.com/30Blackbirds/grundtone/pull/574)
  [`05e6103`](https://github.com/30Blackbirds/grundtone/commit/05e61039743680d52b6b811bc5b311e02c04e132)
  Thanks [@allanasp](https://github.com/allanasp)! - The classes without Vue look like the Vue
  components in more places:

  - `.modal__body` scrolls when it is too tall, and the title and buttons stay in view. Before, the
    whole dialog scrolled. The dialog can now use the full height between the margins, also on a
    phone with a browser bar.
  - `.nav-link__link` fades its background and has a line height of its own, and so do
    `.tree-view__row` and `.divider--labelled`.
  - `.avatar` and `.toggle-label` use the base font.
  - `.anchor-links__link` and `.details__arrow` move at the speed of the theme.

- Updated dependencies
  [[`05e6103`](https://github.com/30Blackbirds/grundtone/commit/05e61039743680d52b6b811bc5b311e02c04e132)]:
  - @grundtone/design-system@3.35.1

## 3.35.0 - 2026-12-29

### Minor Changes

- [#571](https://github.com/30Blackbirds/grundtone/pull/571)
  [`42b6d20`](https://github.com/30Blackbirds/grundtone/commit/42b6d202edd7b25723e8a7b5542432540a619f6b)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTextarea`, `GTOtpInput` and `GTDatePicker`
  have `size`: `sm`, `md` or `lg`, as the other fields. The classes are `.textarea--sm`,
  `.textarea--lg`, `.otp-input--sm` and `.otp-input--lg`. The optional text of `GTSelect` looks as
  that of `GTInput`.

  Fixed: a space was missing between the label and the optional text of `GTInput` and `GTSelect`.

### Patch Changes

- Updated dependencies
  [[`42b6d20`](https://github.com/30Blackbirds/grundtone/commit/42b6d202edd7b25723e8a7b5542432540a619f6b)]:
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

## 3.33.0 - 2026-12-29

### Minor Changes

- [#567](https://github.com/30Blackbirds/grundtone/pull/567)
  [`2199158`](https://github.com/30Blackbirds/grundtone/commit/219915878422c8c18704d9754bc308d1c3b4911c)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTInput` counts characters with `maxChars`,
  `counterText` and `overLimitText`, as `GTTextarea` does. The design system has `.input-count` for
  it.
  - `GTInput` takes a date and a time in one field with `type="datetime-local"`, and also `date` and
    `time`.
  - `min`, `max` and `step` are props of `GTInput`.

### Patch Changes

- Updated dependencies
  [[`2199158`](https://github.com/30Blackbirds/grundtone/commit/219915878422c8c18704d9754bc308d1c3b4911c)]:
  - @grundtone/design-system@3.33.0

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

### Patch Changes

- Updated dependencies
  [[`29ac0e8`](https://github.com/30Blackbirds/grundtone/commit/29ac0e8ea61c3cb324183350e6d0c1aea42a72fe)]:
  - @grundtone/design-system@3.32.0
  - @grundtone/utils@3.32.0

## 3.31.0 - 2026-12-29

### Minor Changes

- [#562](https://github.com/30Blackbirds/grundtone/pull/562)
  [`68993f2`](https://github.com/30Blackbirds/grundtone/commit/68993f23fa83e62639d3ef64b0a53184912bcea4)
  Thanks [@allanasp](https://github.com/allanasp)! - Attributes that are not props now reach the
  control in `GTFileUpload`, `GTTagInput` and `GTDatePicker`, as in the other fields.

  - `aria-label`, `aria-describedby`, `title`, `autofocus` and the like go to the input. `class`,
    `style`, `hidden`, `inert`, `data-*` and listeners stay on the element around it.
  - `GTFileUpload`: `capture` opens the camera on a phone.
  - `GTTagInput`: `maxlength`, `inputmode` and `autocapitalize` work. An `aria-label` also names the
    list of values and the suggestions.
  - `GTTagInput` and `GTDatePicker`: `form` reaches what is sent.

## 3.30.0 - 2026-12-29

### Minor Changes

- [#559](https://github.com/30Blackbirds/grundtone/pull/559)
  [`4265a11`](https://github.com/30Blackbirds/grundtone/commit/4265a11e684ead0ce413d2417f2344a19b477802)
  Thanks [@allanasp](https://github.com/allanasp)! - Attributes that are not props now reach the
  control in `GTSearchField`, `GTSlider` and `GTToggle`, as in the other fields.

  - `autofocus`, `title`, `aria-describedby` and the like go to the input, the thumb or the switch.
    `class`, `style`, `hidden`, `inert`, `data-*` and listeners stay on the element around it.
  - `GTSearchField`: `name` and `maxlength` work. `action`, `method`, `role`, `aria-label` and
    `aria-labelledby` stay on the form.
  - `GTSlider`: `aria-label` names the thumb, and both thumbs with `range`. `id` stays on the frame.
    `form` works.
  - `GTToggle`: `aria-label` names the switch. `form` and `value` reach what is sent.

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

### Patch Changes

- Updated dependencies
  [[`c54d91f`](https://github.com/30Blackbirds/grundtone/commit/c54d91f4aa77590811ebec173eb0f3e4ab757bd2)]:
  - @grundtone/design-system@3.30.0

## 3.29.0 - 2026-12-28

### Minor Changes

- [#555](https://github.com/30Blackbirds/grundtone/pull/555)
  [`c6f257b`](https://github.com/30Blackbirds/grundtone/commit/c6f257bbcca7dc329efed170dde27d6711c74565)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTBadge` can be `outlined`: a thin line and no
  fill, for places where a filled badge is too heavy. It works with every variant and keeps the
  size. Without Vue it is the class `.badge--outlined`.

### Patch Changes

- Updated dependencies
  [[`c6f257b`](https://github.com/30Blackbirds/grundtone/commit/c6f257bbcca7dc329efed170dde27d6711c74565)]:
  - @grundtone/design-system@3.29.0

## 3.28.0 - 2026-12-28

### Minor Changes

- [#553](https://github.com/30Blackbirds/grundtone/pull/553)
  [`d55b01e`](https://github.com/30Blackbirds/grundtone/commit/d55b01e1feda51588b929b5aca02d7727825a9da)
  Thanks [@allanasp](https://github.com/allanasp)! - Attributes that are not props now reach the
  control in `GTInput`, `GTSelect`, `GTPasswordInput`, `GTAutocomplete`, `GTAddressInput` and
  `GTCheckbox`, as they do in `GTTextarea`. Before, `pattern`, `minlength`, `form`, `autofocus`,
  `aria-*` and the like landed on the element around the field, where they did nothing. `class`,
  `style`, `hidden`, `inert`, `data-*` and listeners stay where they were.

  An attribute that had no effect before has one now, and tests that look for it on the outer
  element must look at the control.

## 3.27.0 - 2026-12-28

### Minor Changes

- [#551](https://github.com/30Blackbirds/grundtone/pull/551)
  [`aa7ddd4`](https://github.com/30Blackbirds/grundtone/commit/aa7ddd42e838e3f2161a1730df523edc9571dcaa)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTextarea` can offer suggestions while
  writing: with `suggestions`, `@` opens a list of, for example, people to mention. New props
  `suggestions`, `trigger` and `suggestionsLabel`, event `select` and slot `suggestion`.

  Attributes that are not props, such as `maxlength` and `aria-*`, now go to the `<textarea>` and
  not to the element around it. `class`, `style`, `hidden`, `inert`, `data-*` and listeners stay
  where they were.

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

### Patch Changes

- [#547](https://github.com/30Blackbirds/grundtone/pull/547)
  [`bead13d`](https://github.com/30Blackbirds/grundtone/commit/bead13dcaef66da064191ed787a4cbc20fe38b2a)
  Thanks [@allanasp](https://github.com/allanasp)! - The design system's own classes look like the
  Vue components in six places where they did not:

  - `.input-help` and `.input-error` stand close to their field.
  - `.check-list` and `.nav-list` have the same space between all items.
  - `.accordion__summary` has a line of its own under the heading.
  - `.tooltip` is as wide as its text, not as its trigger.
  - `.toggle` has the same focus ring as other controls.

  A disabled `GTToggle` shows that it cannot be clicked, and a click on it does not reach what is
  behind it, for example a table row.

- Updated dependencies
  [[`9c0303e`](https://github.com/30Blackbirds/grundtone/commit/9c0303ecf430227225022d49b1fc6c64cf73718f),
  [`bead13d`](https://github.com/30Blackbirds/grundtone/commit/bead13dcaef66da064191ed787a4cbc20fe38b2a)]:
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

- [#541](https://github.com/30Blackbirds/grundtone/pull/541)
  [`f30b085`](https://github.com/30Blackbirds/grundtone/commit/f30b08544db27b3e925578eab8acc759969e0965)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTModal` and `GTDrawer` share the code for
  focus, scrolling and Escape. Nothing changes in how they work.

- [#545](https://github.com/30Blackbirds/grundtone/pull/545)
  [`1bf3734`](https://github.com/30Blackbirds/grundtone/commit/1bf373454c9bf51d8fdbcd5d08460a4d02bc1514)
  Thanks [@allanasp](https://github.com/allanasp)! - - A toast keeps its time in an app that
  switches off all animations, for example with `* { animation-duration: 1ms !important }` for
  reduced motion. It went away at once, or never.
  - An impatient click on a button that works for a while before it closes a dialog no longer
    reaches the page when the dialog closes.
- Updated dependencies
  [[`1bf3734`](https://github.com/30Blackbirds/grundtone/commit/1bf373454c9bf51d8fdbcd5d08460a4d02bc1514)]:
  - @grundtone/design-system@3.25.0

## 3.24.2 - 2026-12-27

### Patch Changes

- [#538](https://github.com/30Blackbirds/grundtone/pull/538)
  [`524df4d`](https://github.com/30Blackbirds/grundtone/commit/524df4d21d0bf2eeeb8a1dd28c3d67e4aa8a5d8d)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTModal`, `GTConfirmDialog`, `GTDrawer` and
  `GTCommandPalette`: a double-click on a button that closes them no longer also clicks what lies
  under it on the page.

  `GTOverflowMenu` opens above its trigger when the panel it scrolls in ends before the menu does,
  and no longer opens up past the top of such a panel.

- [#539](https://github.com/30Blackbirds/grundtone/pull/539)
  [`1058ced`](https://github.com/30Blackbirds/grundtone/commit/1058ced148ca1d94ec5b3d95798f34204af77f8c)
  Thanks [@allanasp](https://github.com/allanasp)! - On phones: a long word in a stacked `GTTable`,
  such as an email address, wraps instead of being cut off, and an open `GTModal`, `GTConfirmDialog`
  or `GTDrawer` keeps clear of toasts, so they no longer cover its buttons.

  Toasts now go away by themselves when the system asks for reduced motion.

- Updated dependencies
  [[`1058ced`](https://github.com/30Blackbirds/grundtone/commit/1058ced148ca1d94ec5b3d95798f34204af77f8c)]:
  - @grundtone/design-system@3.24.2

## 3.24.1 - 2026-12-27

### Patch Changes

- [#529](https://github.com/30Blackbirds/grundtone/pull/529)
  [`5768a24`](https://github.com/30Blackbirds/grundtone/commit/5768a248ea069748814c94b3ced53aa4118187c8)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTAppShell`: the page no longer scrolls past
  the shell. A label only for screen readers in the page's own content could push the sidebar and
  the top bar out of view. The body of `GTModal`, the body of a `GTCard` with `fill`, and the panes
  of `GTSplitPane` hold such labels too.

  Content with `position: absolute` in these parts is now placed against the part that scrolls, and
  no longer against the page, unless something inside it is positioned.

- Updated dependencies
  [[`5768a24`](https://github.com/30Blackbirds/grundtone/commit/5768a248ea069748814c94b3ced53aa4118187c8)]:
  - @grundtone/design-system@3.24.1

## 3.24.0 - 2026-12-27

### Minor Changes

- [#524](https://github.com/30Blackbirds/grundtone/pull/524)
  [`a0f08b7`](https://github.com/30Blackbirds/grundtone/commit/a0f08b78d03f93ba077d94e85044ac4937fbfd22)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTAddressInput` says so when the address
  service does not answer, instead of "No addresses found". Change the text with `searchErrorText`.
  The list no longer shows "No addresses found" for a moment while a newer search is running.

### Patch Changes

- [#524](https://github.com/30Blackbirds/grundtone/pull/524)
  [`a0f08b7`](https://github.com/30Blackbirds/grundtone/commit/a0f08b78d03f93ba077d94e85044ac4937fbfd22)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTRichText` gets its editor when `readonly` is
  turned off after the first render, and lets go of it when `readonly` is turned on.

## 3.23.0 - 2026-12-27

### Minor Changes

- [#522](https://github.com/30Blackbirds/grundtone/pull/522)
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)
  Thanks [@allanasp](https://github.com/allanasp)! - New component `GTSkeleton`: a placeholder for
  lines of text, a box or an avatar while content loads.

- [#522](https://github.com/30Blackbirds/grundtone/pull/522)
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)
  Thanks [@allanasp](https://github.com/allanasp)! - With a `GTModal` or modal `GTDrawer` open, Tab
  also reaches the buttons in toasts. A toast that goes away with focus in it hands focus back to
  where it came from. `createFocusTrap` takes `also`, elements outside the container that Tab goes
  through too.

- [#522](https://github.com/30Blackbirds/grundtone/pull/522)
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTooltip` can open to the `left` or `right`,
  also through `tooltipPosition` on `GTIconButton`. It changes side when there is no room.

### Patch Changes

- [#521](https://github.com/30Blackbirds/grundtone/pull/521)
  [`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213)
  Thanks [@allanasp](https://github.com/allanasp)! - The package guides are correct again. The lists
  in `@grundtone/vue` name every component and composable, and the guides say that CSS classes keep
  `gt-` when you rename components.

- [#522](https://github.com/30Blackbirds/grundtone/pull/522)
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)
  Thanks [@allanasp](https://github.com/allanasp)! - Three fixes. `GTOverflowMenu` keeps the side
  `align` asks for when there is room, and changes side when the window or a scrolling panel would
  cut it off. `GTSearchField` fits containers narrower than 27 characters. A click while a `GTModal`
  or `GTDrawer` closes reaches the page under it.
- Updated dependencies
  [[`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213),
  [`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213),
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f),
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f),
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)]:
  - @grundtone/core@3.23.0
  - @grundtone/design-system@3.23.0
  - @grundtone/utils@3.23.0

## 3.22.1 - 2026-12-27

### Patch Changes

- [#518](https://github.com/30Blackbirds/grundtone/pull/518)
  [`f504dd5`](https://github.com/30Blackbirds/grundtone/commit/f504dd54106871c59eb07fa1044ac1581c53d8fa)
  Thanks [@allanasp](https://github.com/allanasp)! - A long list no longer makes the whole page
  scroll because of labels that only screen readers get. The label is now held by its component in
  GTStatusLamp, GTCheckList, GTCountdown, GTFileUpload, GTKbd, GTSpinner, GTAccordion,
  GTCheckboxGroup, GTNavLink, GTSummaryList, GTTable, GTTagInput and GTWeekCalendar, and in the same
  design-system classes.
- Updated dependencies
  [[`f504dd5`](https://github.com/30Blackbirds/grundtone/commit/f504dd54106871c59eb07fa1044ac1581c53d8fa)]:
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

- [#516](https://github.com/30Blackbirds/grundtone/pull/516)
  [`2431dc4`](https://github.com/30Blackbirds/grundtone/commit/2431dc49cea47808814b7174a7ad976a65914638)
  Thanks [@allanasp](https://github.com/allanasp)! - `useField` and `useDateField` share their
  validation code. Nothing works differently.
- Updated dependencies
  [[`8fdc1b5`](https://github.com/30Blackbirds/grundtone/commit/8fdc1b529745e0c1a9e3348485e693e5832bef49)]:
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
  - @grundtone/design-system@3.21.0

## 3.20.1 - 2026-12-27

### Patch Changes

- [#510](https://github.com/30Blackbirds/grundtone/pull/510)
  [`d5e4f78`](https://github.com/30Blackbirds/grundtone/commit/d5e4f78a0cfabf6d7b67fe73c746b65782dcc33d)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTabs` scrolls its list so that the chosen
  tab is in view, when it is first shown and when the choice changes.

## 3.20.0 - 2026-12-27

### Minor Changes

- [#507](https://github.com/30Blackbirds/grundtone/pull/507)
  [`9534aa7`](https://github.com/30Blackbirds/grundtone/commit/9534aa7ac9e40e94ca09b1ac47c59b2bae791b67)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTOtpInput` takes a whole code from autofill,
  and its boxes have names and `aria-invalid`. `GTInput` takes `inputmode`. `GTTagInput` tells with
  `v-model:text` what is typed or refused and not a value yet. `formatDate` and `formatRelativeTime`
  take `dateStyle`.

- [#506](https://github.com/30Blackbirds/grundtone/pull/506)
  [`c2dc116`](https://github.com/30Blackbirds/grundtone/commit/c2dc116cb1f2a09d120cf8e2b34d5846f1c5f338)
  Thanks [@allanasp](https://github.com/allanasp)! - A checked and disabled checkbox or radio shows
  its mark again. `GTSelect` takes `aria-label` when it has no visible label. `GTBulkActionBar` can
  lie in a modal or a panel with `position="sticky"`. In `GTMediaGrid`, `click-mode="toggle"` lets
  people pick several files by click or tap, and `enter-mode="only"` makes Enter select one file.

- [#508](https://github.com/30Blackbirds/grundtone/pull/508)
  [`f81ab5f`](https://github.com/30Blackbirds/grundtone/commit/f81ab5f133201d1cbed50e2408606c34e05143f2)
  Thanks [@allanasp](https://github.com/allanasp)! - Events in `GTWeekCalendar` take a `color`, for
  example one per place. It colours the bar in all three views; the dashed outline and the stripes
  still show the state.

### Patch Changes

- Updated dependencies
  [[`9534aa7`](https://github.com/30Blackbirds/grundtone/commit/9534aa7ac9e40e94ca09b1ac47c59b2bae791b67),
  [`c2dc116`](https://github.com/30Blackbirds/grundtone/commit/c2dc116cb1f2a09d120cf8e2b34d5846f1c5f338)]:
  - @grundtone/utils@3.20.0
  - @grundtone/design-system@3.20.0

## 3.19.0 - 2026-12-26

### Minor Changes

- [#502](https://github.com/30Blackbirds/grundtone/pull/502)
  [`8155060`](https://github.com/30Blackbirds/grundtone/commit/8155060b340abef28a3a65a2a2416af270b2b09c)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTSelect`, `GTAutocomplete`, `GTAddressInput`,
  `GTCheckbox`, `GTCheckboxGroup`, `GTRadioGroup`, `GTToggle`, `GTOtpInput` and `GTDatePicker` send
  `focus` and `blur`, so `useField` can validate them when they are left. A field with several parts
  sends each once, not between its parts.

  `GTPasswordInput` no longer sends `blur` in Safari when the password is shown or hidden.
  `GTDatePicker` moves focus to its calendar button after a day is chosen; before, focus was lost.

- [#504](https://github.com/30Blackbirds/grundtone/pull/504)
  [`38543b1`](https://github.com/30Blackbirds/grundtone/commit/38543b1767046e4f26870d7a7f4e6ad8592b6da5)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTagInput` is a field for a list of short
  values such as codes, keywords or addresses. Values are typed or pasted ("da, en" gives two),
  checked one by one with `validate`, limited with `max`, never repeated and kept in order.
  Suggestions are optional.

### Patch Changes

- Updated dependencies
  [[`7273751`](https://github.com/30Blackbirds/grundtone/commit/72737517d4e00d1c557c7447ff20b703fcd9c364)]:
  - @grundtone/utils@3.19.0

## 3.18.2 - 2026-12-26

### Patch Changes

- [#499](https://github.com/30Blackbirds/grundtone/pull/499)
  [`94e5d39`](https://github.com/30Blackbirds/grundtone/commit/94e5d396598980995f71772ab14245b2a7b1d281)
  Thanks [@allanasp](https://github.com/allanasp)! - The documented classes `.img-fluid`,
  `.img-thumbnail`, `.img-cover`, `.img-contain`, `.gt-icon` and `.gt-icon--xs` to `.gt-icon--2xl`
  are now in the built CSS. They were documented, but missing from it.

- [#497](https://github.com/30Blackbirds/grundtone/pull/497)
  [`57113ab`](https://github.com/30Blackbirds/grundtone/commit/57113abbb8e736a85dbfba36f7232248089f31c4)
  Thanks [@allanasp](https://github.com/allanasp)! - Remove leftover files that nothing used.
  Nothing changes in how the packages work.

- [#500](https://github.com/30Blackbirds/grundtone/pull/500)
  [`f720ad4`](https://github.com/30Blackbirds/grundtone/commit/f720ad4f370e497b4acecbf0d636f442a8420b4a)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTabs`, vertical with the `after-list` slot:
  no more empty space below a panel that is higher than the list, and the list no longer disappears
  when the tabs have a fixed height and the panel is higher. `GTModal` and `GTDrawer`: Escape works
  from the moment they open, not only after the first frame.
- Updated dependencies
  [[`94e5d39`](https://github.com/30Blackbirds/grundtone/commit/94e5d396598980995f71772ab14245b2a7b1d281),
  [`57113ab`](https://github.com/30Blackbirds/grundtone/commit/57113abbb8e736a85dbfba36f7232248089f31c4)]:
  - @grundtone/design-system@3.18.2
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
  - @grundtone/utils@3.18.1
  - @grundtone/design-system@3.18.1

## 3.18.0 - 2026-12-26

### Minor Changes

- [#493](https://github.com/30Blackbirds/grundtone/pull/493)
  [`4bae30c`](https://github.com/30Blackbirds/grundtone/commit/4bae30c3c03d4b261b4f4974ed1fa70609d1b9bf)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTSortableList` and `GTTable` with
  `reorderable`:

  - `move(from, to)` moves a row from outside, such as from a menu in the row. It emits, reads the
    new position out and keeps focus on the menu.
  - `arrowKeys`: Up and Down move the row from its grip without Alt too.

  `GTSortableList`: `hideDisabled` leaves out the grips and move buttons of a disabled list. When
  the items are replaced by another set, the two sets no longer show together for a moment.

  `GTTabs`: the new slot `after-list` goes right after the tab list, for example for a button that
  adds a tab. The label of a tab has an element of its own, `gt-tabs__label`, which can be cut with
  an ellipsis.

  `GTTable`: `labelHidden` on a column keeps its header for screen readers only.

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

## 3.16.2 - 2026-12-26

### Patch Changes

- [#488](https://github.com/30Blackbirds/grundtone/pull/488)
  [`1b54ae8`](https://github.com/30Blackbirds/grundtone/commit/1b54ae878045175c10e9a630c6e33b1a3ddeb246)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTCodeBlock`: long lines can be scrolled with
  the keyboard. The code is now in the tab order.

- [#489](https://github.com/30Blackbirds/grundtone/pull/489)
  [`83295ad`](https://github.com/30Blackbirds/grundtone/commit/83295ad49bc22d95f29f932a19174c069c74cc1e)
  Thanks [@allanasp](https://github.com/allanasp)! - Rows in `GTSortableList` and in a `GTTable`
  with `reorderable` can now be dragged upwards. The browser took the pointer from the grip as soon
  as its row moved, which cancelled the drag. Escape while dragging now also works after the row has
  moved, and no longer closes a dialog around the list.

  `GTTabs` no longer emits `update:modelValue` when the active tab is clicked again. It did so
  without asking `beforeChange`.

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

- Updated dependencies
  [[`d6cf77a`](https://github.com/30Blackbirds/grundtone/commit/d6cf77a4ea2e528122b05b06cc9d594e345bb1bd)]:
  - @grundtone/utils@3.16.1
  - @grundtone/design-system@3.16.1

## 3.16.0 - 2026-12-25

### Minor Changes

- [#481](https://github.com/30Blackbirds/grundtone/pull/481)
  [`2c1aae3`](https://github.com/30Blackbirds/grundtone/commit/2c1aae3ff915e93b4b42e816b06c5b5e229a32ae)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTable` has `reorderable`: rows are put in
  order by dragging their grip, with Alt+Up / Alt+Down on it, or with Move up / Move down buttons.
  Bind `v-model:rows` to take the new order. It works together with selection, cell editing and
  stacked rows.

### Patch Changes

- Updated dependencies
  [[`2c1aae3`](https://github.com/30Blackbirds/grundtone/commit/2c1aae3ff915e93b4b42e816b06c5b5e229a32ae)]:
  - @grundtone/design-system@3.16.0

## 3.15.0 - 2026-12-25

### Minor Changes

- [#478](https://github.com/30Blackbirds/grundtone/pull/478)
  [`52731e3`](https://github.com/30Blackbirds/grundtone/commit/52731e30c1f5a9432e4e619b762e8037bd4f2395)
  Thanks [@allanasp](https://github.com/allanasp)! - - The dialog defaults can carry `closeLabel`,
  so a translated app names the close button of every dialog once.
  - `GTTabs` has `beforeChange`, asked before another tab is chosen. Return `false`, or a promise of
    it, to stay, for example while a dialog asks about unsaved changes.
  - `GTSortableList` has `selected`, which marks a row, and `hideMoves`, which leaves out the Move
    up and Move down buttons. The grip and its keys keep working.

### Patch Changes

- Updated dependencies
  [[`52731e3`](https://github.com/30Blackbirds/grundtone/commit/52731e30c1f5a9432e4e619b762e8037bd4f2395)]:
  - @grundtone/design-system@3.15.0

## 3.14.0 - 2026-12-25

### Minor Changes

- [#477](https://github.com/30Blackbirds/grundtone/pull/477)
  [`9cdb9d9`](https://github.com/30Blackbirds/grundtone/commit/9cdb9d94d796541b6a58f45d51554ecd8fc18496)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTConfirmDialog` has `confirmDisabled`, which
  keeps the confirm button disabled until the parent allows it, for example until a name is typed in
  the default slot. Cancel, Escape and close keep working. `initialFocus` puts the focus in a field
  when the dialog opens, as on `GTModal`.

## 3.13.1 - 2026-12-25

### Patch Changes

- Updated dependencies
  [[`37b4610`](https://github.com/30Blackbirds/grundtone/commit/37b4610996fdedc874bbc51c8a77b0edfb133dae)]:
  - @grundtone/core@3.13.1
  - @grundtone/design-system@3.13.1
  - @grundtone/utils@3.13.1

## 3.13.0 - 2026-12-25

### Minor Changes

- [#472](https://github.com/30Blackbirds/grundtone/pull/472)
  [`01bb5ba`](https://github.com/30Blackbirds/grundtone/commit/01bb5bafc4efa71972b73f074749ec48fa0127b0)
  Thanks [@allanasp](https://github.com/allanasp)! - Window cards with a close button, and raised
  buttons.

  - `GTCard variant="window"` takes the title bar options of the window modal: `closePosition`,
    `closeIcon`, `closeLabel` and `titleAlign`. `closable` adds the close button, which emits
    `close`.
  - `GTCard variant="window" fill` is as high as its container. The body fills it without padding
    and scrolls inside it.
  - `GTButton raised` stands up from the surface with a thicker bottom edge and goes down while
    pressed. `.buttons-raised` on an ancestor does it for every button inside, and `--button-raise`
    sets the height of the edge (default `2px`).
  - The HTML classes follow: `.card__close`, `.card__close--box`, `.card--title-center`,
    `.card--fill`, `.btn-raised`, and the mixins `button-raised`, `button-raised-plain` and
    `window-close`.
  - Docs: why `--shadow-hard-color` on `:root` has no effect when a theme is applied at run time.

  Nothing changes for existing cards and buttons.

### Patch Changes

- Updated dependencies
  [[`01bb5ba`](https://github.com/30Blackbirds/grundtone/commit/01bb5bafc4efa71972b73f074749ec48fa0127b0)]:
  - @grundtone/design-system@3.13.0

## 3.12.2 - 2026-12-25

### Patch Changes

- [#467](https://github.com/30Blackbirds/grundtone/pull/467)
  [`edff60a`](https://github.com/30Blackbirds/grundtone/commit/edff60a0fff0d70de1655b9f4a32be79161fe7a0)
  Thanks [@allanasp](https://github.com/allanasp)! - Raise the runtime dependencies: Tiptap 3.35.3
  in `@grundtone/vue`, `@nuxt/kit` 4.7.1 in `@grundtone/nuxt` and the MCP SDK 1.32.3 in
  `@grundtone/mcp`. No API changes.

- [#469](https://github.com/30Blackbirds/grundtone/pull/469)
  [`865e74a`](https://github.com/30Blackbirds/grundtone/commit/865e74a0600858ce29f0b591e5347981ee6e10cf)
  Thanks [@allanasp](https://github.com/allanasp)! - GTWeekCalendar: accessible names now hold the
  visible text (WCAG 2.5.3, axe `label-content-name-mismatch`).

  - A cell in the day and week views is named by its content: day and hour, the day marker and its
    events. It no longer has an `aria-label`, so select it by role and name instead of by that
    attribute.
  - An event's name uses the time shown on it, `10–18` instead of `10:00–18:00`. `eventLabel` gets
    the same text.

## 3.12.1 - 2026-12-24

### Patch Changes

- [#465](https://github.com/30Blackbirds/grundtone/pull/465)
  [`d5b7c43`](https://github.com/30Blackbirds/grundtone/commit/d5b7c43ea9e2fdcbdfc289cff0cc70a57482969b)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTConfirmDialog` declares `closeLabel`, the
  accessible name of its close button. The default is still "Close".

## 3.12.0 - 2026-12-23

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
  - @grundtone/design-system@3.12.0

## 3.11.1 - 2026-12-23

### Patch Changes

- [#455](https://github.com/30Blackbirds/grundtone/pull/455)
  [`d33f9c8`](https://github.com/30Blackbirds/grundtone/commit/d33f9c86595d6047027543938df6895ef8d91a52)
  Thanks [@allanasp](https://github.com/allanasp)! - Select: selects get taller and are now as high
  as a text input of the same size. With the default line height that is 27 → 31px (sm), 36 → 42px
  (md) and 55 → 61px (lg) in Chrome. Check layouts that depended on the old height.

- [#456](https://github.com/30Blackbirds/grundtone/pull/456)
  [`394f22d`](https://github.com/30Blackbirds/grundtone/commit/394f22d704bbb513a808fb5bc2471c0464026230)
  Thanks [@allanasp](https://github.com/allanasp)! - Text contrast, with and without the `gt-`
  prefix:

  - Text that carries information no longer uses `--color-text-tertiary` (2.07:1 on white). The
    token keeps its value and is now for decoration only, such as separators and decorative icons.
  - `--color-text-secondary`: table headers, captions and footers, summary list labels, `.caption`
    and figure captions, chart descriptions and footers, error page descriptions, breadcrumb text,
    the pagination ellipsis and the rich text placeholder.
  - `--color-text`, where the background is grey or tinted: accordion summaries, anchor links and
    their heading, autocomplete descriptions, empty and loading lines, chart tooltip labels and the
    labels of a stacked table.
  - The danger item of the overflow menu uses `--color-error-dark` (6.16:1 in light mode, before:
    4.30:1). If your theme sets `error`, set `errorDark` too.
  - GTSelect, GTAutocomplete and GTAddressInput: the help line gets the same size, colour and margin
    as on GTInput, and the required mark of GTSelect and GTAutocomplete is red.

- Updated dependencies
  [[`d33f9c8`](https://github.com/30Blackbirds/grundtone/commit/d33f9c86595d6047027543938df6895ef8d91a52),
  [`394f22d`](https://github.com/30Blackbirds/grundtone/commit/394f22d704bbb513a808fb5bc2471c0464026230)]:
  - @grundtone/design-system@3.11.1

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

- [#445](https://github.com/30Blackbirds/grundtone/pull/445)
  [`7986b57`](https://github.com/30Blackbirds/grundtone/commit/7986b57936ac7542217e8e7be557b6d614454eda)
  Thanks [@allanasp](https://github.com/allanasp)! - GTTabs:

  - New prop `orientation`. `vertical` puts the tab list to the left of the panel, moves with the up
    and down arrow keys and sets `aria-orientation="vertical"`. The default is `horizontal`.
  - New slot `trailing` (`{ tab, active }`) at the end of every tab button, such as a status lamp.
  - The default `ariaLabel` is now `Tabs` (before: `Faner`). Set `ariaLabel` for another language.
  - The panels are now wrapped in `.gt-tabs__panels`, which takes no box when horizontal. A selector
    such as `.gt-tabs > .gt-tabs__panel` no longer matches.
  - MCP: republished so the catalog includes the new prop.

- [#448](https://github.com/30Blackbirds/grundtone/pull/448)
  [`804f531`](https://github.com/30Blackbirds/grundtone/commit/804f531d713d2de3b30373d53e3cf537a2988a65)
  Thanks [@allanasp](https://github.com/allanasp)! - Add a square tag shape: `shape="square"` on
  `GTTag` and the `.tag--square` class give small corners and the mono font, which a theme can
  change with `--gt-tag-square-font`. The pill stays the default.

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

- [#454](https://github.com/30Blackbirds/grundtone/pull/454)
  [`9726c01`](https://github.com/30Blackbirds/grundtone/commit/9726c01d9699cd8ade72c9cbb2893103797bbfc3)
  Thanks [@allanasp](https://github.com/allanasp)! - Date input: the day, month and year fields are
  as wide as their digits again. The input class `width: 100%` overrode them, so the fields ran
  together and could cover the next grid column. They now wrap to a new line when the column is too
  narrow.
- Updated dependencies
  [[`9726c01`](https://github.com/30Blackbirds/grundtone/commit/9726c01d9699cd8ade72c9cbb2893103797bbfc3),
  [`58e7a57`](https://github.com/30Blackbirds/grundtone/commit/58e7a574dad4925976957e008db99df526a7f7fc),
  [`c52700b`](https://github.com/30Blackbirds/grundtone/commit/c52700ba5d68025f8de18ccedb5e8b6f4b66b391),
  [`804f531`](https://github.com/30Blackbirds/grundtone/commit/804f531d713d2de3b30373d53e3cf537a2988a65),
  [`4bd5aca`](https://github.com/30Blackbirds/grundtone/commit/4bd5acaeb94c8ec6fb4e3b0d53e26d4c2610e991),
  [`a70bcad`](https://github.com/30Blackbirds/grundtone/commit/a70bcad740c159fd35e06b81c1ede327b946d1ff),
  [`e855bc1`](https://github.com/30Blackbirds/grundtone/commit/e855bc1a70366e66de276f0d0b58cce6a1f4387e)]:
  - @grundtone/design-system@3.11.0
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

- Updated dependencies
  [[`3ff40bb`](https://github.com/30Blackbirds/grundtone/commit/3ff40bb32c362c0859019f9a49ef6f51811d7c84),
  [`e9aa6e1`](https://github.com/30Blackbirds/grundtone/commit/e9aa6e1edbf19e747ae26d9f5d5362eddd1e40ad),
  [`93f18bb`](https://github.com/30Blackbirds/grundtone/commit/93f18bb0f2f4ac9df7199ecf2690d060420567e3)]:
  - @grundtone/design-system@3.10.0
  - @grundtone/icons@3.10.0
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

- [#426](https://github.com/30Blackbirds/grundtone/pull/426)
  [`f397d70`](https://github.com/30Blackbirds/grundtone/commit/f397d704c136d6bc82f12f9afdd5664e986194b3)
  Thanks [@allanasp](https://github.com/allanasp)! - Visual fixes and clean-up:

  - `GTFileUpload` and `.file-upload`: the browse link keeps the text colour and the underline
    carries the primary colour, so it no longer depends on primary passing 4.5:1 on
    `--color-surface-alt`.
  - `GTMediaTile` and `.media-tile`: the selected ring is drawn over the preview, so it shows all
    the way round on light and dark images. The check mark gets a surface ring. No layout shift.
  - `GTPagination` and `.pagination`: a disabled button is dimmed with opacity, like `GTButton`,
    instead of `--color-text-tertiary`, which looked enabled in dark mode.
  - `@grundtone/core`: removes the unused copy of the icon registry and its generator. Icons live in
    `@grundtone/icons`; the `IconDefinition` and `IconRegistry` types are unchanged.

- Updated dependencies
  [[`f397d70`](https://github.com/30Blackbirds/grundtone/commit/f397d704c136d6bc82f12f9afdd5664e986194b3),
  [`0f2a16b`](https://github.com/30Blackbirds/grundtone/commit/0f2a16ba998e8e827a855e315d9f724e2ab0301a),
  [`63338ea`](https://github.com/30Blackbirds/grundtone/commit/63338ea8498d733907f659400e5f0b301e704012),
  [`7a7fbfe`](https://github.com/30Blackbirds/grundtone/commit/7a7fbfe76ca10971f6dbd1dc8fd1afb9603fa014)]:
  - @grundtone/design-system@3.9.0
  - @grundtone/core@3.9.0
  - @grundtone/icons@3.9.0
  - @grundtone/utils@3.9.0

## 3.8.1 - 2026-12-21

### Patch Changes

- [#417](https://github.com/30Blackbirds/grundtone/pull/417)
  [`790e9e9`](https://github.com/30Blackbirds/grundtone/commit/790e9e99be526a4f38e502e34e07438ddb387f88)
  Thanks [@allanasp](https://github.com/allanasp)! - Example names in the component demos and the
  email README now come from one generated fixture
  ([rockfaker](https://github.com/30Blackbirds/rockfaker), seed 42, Danish locale) instead of
  hand-written names. No component behaviour or API changes.

- [#416](https://github.com/30Blackbirds/grundtone/pull/416)
  [`d7cb6c5`](https://github.com/30Blackbirds/grundtone/commit/d7cb6c5919334b1370d1352a96d7fc63b07f9c20)
  Thanks [@allanasp](https://github.com/allanasp)! - One shared loading placeholder style. The new
  `skeleton-pulse` mixin and `gt-skeleton-pulse` keyframes (off under `prefers-reduced-motion`)
  replace the separate table and media grid pulses, and a `.skeleton` utility is added. Class names
  are unchanged; the pulse is now 1.5s to 50% opacity for both components.
- Updated dependencies
  [[`d7cb6c5`](https://github.com/30Blackbirds/grundtone/commit/d7cb6c5919334b1370d1352a96d7fc63b07f9c20)]:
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
  - @grundtone/design-system@3.8.0
  - @grundtone/utils@3.8.0
  - @grundtone/core@3.8.0

## 3.7.0 - 2026-12-21

### Minor Changes

- [#407](https://github.com/30Blackbirds/grundtone/pull/407)
  [`3e7fcf8`](https://github.com/30Blackbirds/grundtone/commit/3e7fcf88f44b36a461c9a757a296f006286de35d)
  Thanks [@allanasp](https://github.com/allanasp)! - Add 20 icons to `@grundtone/icons` (plus,
  help-circle, activity, sliders-horizontal, log-out, user, keyboard, book-open, braces,
  message-square, mail, copy, box, building-2, app-window, chevron-down, image, layout-grid, tag,
  rocket) and a new `object` category. Add `applyThemeTokens()` to `@grundtone/vue`, which writes
  only the CSS variables it is given; `applyThemeToDOM()` is unchanged.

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

### Patch Changes

- Updated dependencies
  [[`3e7fcf8`](https://github.com/30Blackbirds/grundtone/commit/3e7fcf88f44b36a461c9a757a296f006286de35d),
  [`b4319f7`](https://github.com/30Blackbirds/grundtone/commit/b4319f70c05b4c5d726d4522af5debbc845447c4),
  [`785c03d`](https://github.com/30Blackbirds/grundtone/commit/785c03df6cfa6ad96777b07a591dfa70182f2ea5)]:
  - @grundtone/icons@3.7.0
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
  - @grundtone/design-system@3.6.1

## 3.6.0 - 2026-12-19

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
  - @grundtone/design-system@3.6.0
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

- [#351](https://github.com/30Blackbirds/grundtone/pull/351)
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f)
  Thanks [@allanasp](https://github.com/allanasp)! - Update the documentation links in the package
  READMEs to the new site URL.

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.

- [#345](https://github.com/30Blackbirds/grundtone/pull/345)
  [`34f540a`](https://github.com/30Blackbirds/grundtone/commit/34f540aca999165d40cab76d5db786a1ed072c67)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - Update runtime dependencies.
- Updated dependencies
  [[`851f2a7`](https://github.com/30Blackbirds/grundtone/commit/851f2a7d086f25ac4bbcbd511e42f94bc3cdb91e),
  [`a94d29e`](https://github.com/30Blackbirds/grundtone/commit/a94d29ed36b8ae4e1ccc87055ea9bf40d0f19583),
  [`6fe38d5`](https://github.com/30Blackbirds/grundtone/commit/6fe38d5363164102ba61e91ca46aba290c02f29f),
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)]:
  - @grundtone/design-system@3.5.0
  - @grundtone/core@3.5.0
  - @grundtone/utils@3.5.0
  - @grundtone/icons@3.5.0

## 3.4.0 - 2026-11-12

### Minor Changes

- [#332](https://github.com/KlangHaus/grundtone/pull/332)
  [`20b6e0b`](https://github.com/KlangHaus/grundtone/commit/20b6e0ba3f82828da198071516732ad935b040dd)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTable` gains `stackBelow`, which says below
  which named breakpoint a `responsive` table stacks its rows: `'sm'` (40rem, the default and
  today's behaviour), `'md'` (768px), `'lg'` (1024px), `'xl'` (1280px) or `'2xl'` (1536px). Without
  the prop nothing changes. The design system adds the matching `.table-wrapper--stack-md`, `-lg`,
  `-xl` and `-2xl` modifier classes, built from the default breakpoint scale.

- [#330](https://github.com/KlangHaus/grundtone/pull/330)
  [`cf2dfbf`](https://github.com/KlangHaus/grundtone/commit/cf2dfbfe3ce3a00025e43efc88bff2f2841b3c32)
  Thanks [@allanasp](https://github.com/allanasp)! - Accessible labels that were fixed text in the
  templates are now props, so an app can set them in its own language. Each default is the text the
  component rendered before, so nothing changes unless you pass the prop.

  - `GTAlert`, `GTCookieMessage`, `GTModal`, `GTToast`: `closeLabel`
  - `GTToastContainer`: `closeLabel` for every toast it shows, and `useToast` takes a per-toast
    `closeLabel` option that wins over it
  - `GTDatePicker`: `openCalendarLabel`, `closeCalendarLabel`, `previousMonthLabel`,
    `nextMonthLabel`
  - `GTRichText`: `toolbarLabel`, `linkInputLabel`, `openLinkLabel`, `editLinkLabel`,
    `removeLinkLabel`
  - `GTCodeBlock`: `copyLabel`, `copiedLabel`
  - `GTCarousel`: `previousSlideLabel`, `nextSlideLabel`, `goToSlideLabel(slide)`
  - `GTTable`: `selectAllLabel`, `selectRowLabel(row)`
  - `GTTag`: `removeLabel(label)`
  - `GTFileUpload`: `removeFileLabel(fileName)`
  - `GTSlider`: `minimumThumbLabel(label)`, `maximumThumbLabel(label)` (range mode)
  - `GTErrorPage`: `illustrationLabel(code)`

  The props shown with an argument take a function, because their text includes a value (a row
  number, a file name, a status code).

  If you passed one of these names as a plain attribute (for example `close-label="…"`), it used to
  land on the component's root element as an HTML attribute; it now sets the prop instead.

### Patch Changes

- [#327](https://github.com/KlangHaus/grundtone/pull/327)
  [`2410742`](https://github.com/KlangHaus/grundtone/commit/241074255f211542906529b7640f4b823c4cf2ab)
  Thanks [@allanasp](https://github.com/allanasp)! - The neutral badge (`GTBadge variant="neutral"`
  and `.badge--neutral`) now uses `--color-text` instead of `--color-text-secondary` for its text.
  The old pair measured 4.15:1 on `--color-surface-alt` in light mode, below WCAG AA for small text.
  The grey surface is unchanged.
- Updated dependencies
  [[`2410742`](https://github.com/KlangHaus/grundtone/commit/241074255f211542906529b7640f4b823c4cf2ab),
  [`20b6e0b`](https://github.com/KlangHaus/grundtone/commit/20b6e0ba3f82828da198071516732ad935b040dd)]:
  - @grundtone/design-system@3.4.0

## 3.3.3 - 2026-11-08

### Patch Changes

- [#315](https://github.com/KlangHaus/grundtone/pull/315)
  [`c275bd9`](https://github.com/KlangHaus/grundtone/commit/c275bd9fab150e8a48501eeec1bbf3ab8d8cfbfc)
  Thanks [@allanasp](https://github.com/allanasp)! - README: the usage example now imports the names
  the package exports (`GTButton`, `GTIcon`, `GrundtoneThemeProvider`) instead of `Button`, `Icon`
  and `ThemeProvider`, which did not resolve.

## 3.3.1 - 2026-11-06

### Patch Changes

- [#302](https://github.com/KlangHaus/grundtone/pull/302)
  [`814b244`](https://github.com/KlangHaus/grundtone/commit/814b244066af81a3bcca4d42135cc70432a4deaa)
  Thanks [@allanasp](https://github.com/allanasp)! - Require the `@tiptap/*` packages ^3.32.2. From
  3.32.2, `@tiptap/html` accepts happy-dom ^21.0.4 as its peer. That version fixes
  GHSA-834v-8h66-3h79 (host code execution through happy-dom's ESM compiler) and GHSA-c8p4-j97h-3vg8
  (high), so the server-side `fromHTML` path no longer has to sit on happy-dom 20.

## 3.3.0 - 2026-10-22

### Minor Changes

- [#246](https://github.com/KlangHaus/grundtone/pull/246)
  [`4ad6655`](https://github.com/KlangHaus/grundtone/commit/4ad665541a6740a7423c0b63413b8cb1b8a84966)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTRichText`: add `fromHTML(html, features?)`
  for migrating stores that hold HTML today.

  Convert **once** on load and own the `JSONContent` afterwards. The component deliberately has no
  `html` prop — two inputs to the same state would have to decide which wins when both are set, and
  that decision is a future bug report rather than a feature.

  🔴 **`fromHTML` is not a sanitizer and must not be used as one.** It is a parser against a schema:
  anything with no place in the extension set has no place in the resulting document, so the effect
  looks like an allowlist while the mechanism is "unknown node is not in the schema". Extend the
  extension set with anything that accepts arbitrary attributes and that property changes — do not
  remove a sanitizer behind this function on the grounds that "the converter cleans it".

  The extension set is now built in one place and shared by the editor and the converter, so a
  document the converter accepts cannot be one the editor's schema drops on first open.

### Patch Changes

- [#271](https://github.com/KlangHaus/grundtone/pull/271)
  [`af12912`](https://github.com/KlangHaus/grundtone/commit/af12912f21ca0861a03080b64470759776cb6d61)
  Thanks [@allanasp](https://github.com/allanasp)! - Tinted badges (info, success, warning, error)
  now use the neutral text colour on their status tint instead of the status colour itself, so their
  text meets WCAG AA (≥ 4.5:1) in light and dark mode. Before, light mode measured 1.51–3.78:1. The
  tint and the dot still carry the status colour, as in `GTAlert`. This applies to both
  `.gt-badge--*` and `.badge--*`.
- Updated dependencies
  [[`14e10ed`](https://github.com/KlangHaus/grundtone/commit/14e10ed26e95996f1f2d3e2c06b5cf5947b36412),
  [`af12912`](https://github.com/KlangHaus/grundtone/commit/af12912f21ca0861a03080b64470759776cb6d61)]:
  - @grundtone/core@3.3.0
  - @grundtone/icons@3.3.0
  - @grundtone/utils@3.3.0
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

## 3.2.1 - 2026-09-20

### Patch Changes

- [#217](https://github.com/KlangHaus/grundtone/pull/217)
  [`5cf1dca`](https://github.com/KlangHaus/grundtone/commit/5cf1dca9d1f096d7bd082d17ef62fcb816c6b9d5)
  Thanks [@allanasp](https://github.com/allanasp)! - Emit type re-exports as bare specifiers, so
  consumers can resolve them.

  The published declarations re-exported through `'../../utils/src'` and `'../../core/src'`. Neither
  `@grundtone/utils` nor `@grundtone/core` publishes `src`, so the target existed in no consumer
  install. Measured on a real install of 3.2.0: with `skipLibCheck: false` tsc reports 13 × TS2307;
  with `skipLibCheck: true` — what most consumers run — it reports nothing, and `required`,
  `getSystemThemeMode`, `Validator`, `ValidationResult`, `IconDefinition` and `IconRegistry` are
  silently `any`.

  The declaration build now runs with a tsconfig that does not remap the `@grundtone` scope onto
  sibling sources, so the emitter writes the specifier the author typed.

## 3.2.0 - 2026-09-19

### Patch Changes

- [#176](https://github.com/KlangHaus/grundtone/pull/176)
  [`52fc360`](https://github.com/KlangHaus/grundtone/commit/52fc360c7a1b0ab8bf7982f8695ca519288b9502)
  Thanks [@allanasp](https://github.com/allanasp)! - Løft `@tiptap/*`-afhængighederne fra `^3.29.1`
  til `^3.31.3`.

  Rettelsen gælder GHSA-cp6q-959q-f8rh: `@tiptap/core`s `mergeAttributes()` behandler en egen
  `__proto__`-nøgle som en prototype-write. Fixet ligger i `@tiptap/core` 3.30.4.

  `@tiptap/core` er ikke en direkte afhængighed her — den kommer via de seks `@tiptap/*`-pakker, som
  peer-pinner den EKSAKT til deres egen version. Et gulv på `core` alene ville derfor bryde tre
  eksakte peer-pins; vejen er at løfte søskendepakkerne, hvorefter core følger med.

  Ingen API-ændring i `@grundtone/vue`. 809 tests uændret grønne.

- Updated dependencies
  [[`90bc07d`](https://github.com/KlangHaus/grundtone/commit/90bc07df2e7cdff7368a692fdd60f354da5445d2),
  [`97e4bb9`](https://github.com/KlangHaus/grundtone/commit/97e4bb9b100dbe8ca98a71e52012ee9bc28c3005),
  [`97e4bb9`](https://github.com/KlangHaus/grundtone/commit/97e4bb9b100dbe8ca98a71e52012ee9bc28c3005)]:
  - @grundtone/core@3.2.0
  - @grundtone/design-system@3.2.0
  - @grundtone/icons@3.2.0
  - @grundtone/utils@3.2.0

## 3.1.0 - 2026-08-30

### Minor Changes

- [#171](https://github.com/KlangHaus/grundtone/pull/171)
  [`b2a5085`](https://github.com/KlangHaus/grundtone/commit/b2a5085c7a2094c7585e980b5b22a022dc1ca492)
  Thanks [@allanasp](https://github.com/allanasp)! - New `GTBulkActionBar`: a sticky bar that rises
  from the bottom of the viewport when rows are selected, carrying the actions that apply to the
  whole selection.

  Three contracts are worth knowing before using it, each one there because the obvious alternative
  produces a specific failure:

  - **It outlives the selection.** Visibility is `count > 0` OR an unacknowledged receipt. On full
    success the consumer clears the selection — bound to the count alone, the result would vanish in
    the same tick it was set, and a successful action would be indistinguishable from no action.
  - **It reserves its own space** on `document.body` and releases it again, so the last row of the
    list never ends up under it. Consumers add no padding.
  - **It never clears the selection** — it emits `clear`. The consumer clears conditionally on the
    outcome so a partial success stays retryable on exactly the rows that were missed.

  Also adds `--blur-overlay` (8px) as a foundation token for overlaid surfaces. The carousel
  controls, which had the value hard-coded, now reference it — two independent surfaces landing on
  the same physical value is what a shared token is for.

### Patch Changes

- [#173](https://github.com/KlangHaus/grundtone/pull/173)
  [`bef6db7`](https://github.com/KlangHaus/grundtone/commit/bef6db7da98a0600d64de2055525876c44c34096)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTBulkActionBar`: two fixes from a
  retrospective review.

  - **Reserved space is now reconciled between instances.** It lives on a single custom property on
    `document.body`, and releasing it on one bar's unmount used to strip it from every other bar too
    — including one still on screen, whose last row then slid underneath it. The largest claim wins,
    and the property only returns to zero when the last bar goes.
  - **New optional `selectionKey`.** The receipt was discarded on a change of count, so swapping
    three selected rows for three others left a stale "3 of 3 moved" beside a completely fresh
    selection. A count cannot express identity; pass a key when your selection can change without
    changing size.

- Updated dependencies
  [[`b2a5085`](https://github.com/KlangHaus/grundtone/commit/b2a5085c7a2094c7585e980b5b22a022dc1ca492)]:
  - @grundtone/design-system@3.1.0

## 3.0.1 - 2026-08-28

### Patch Changes

- [#170](https://github.com/KlangHaus/grundtone/pull/170)
  [`539ca9c`](https://github.com/KlangHaus/grundtone/commit/539ca9c312f8b683fc7be09212e7c10d0a6eeee1)
  Thanks [@allanasp](https://github.com/allanasp)! - GTIcon now warns when the `icon` prop contains
  active markup (script tags, event handlers, `javascript:` URLs, `foreignObject` or SMIL
  `animate`/`set`). The prop's body is rendered with `v-html` and is not sanitised, so binding it to
  user-controlled data is an XSS footgun; the `name` prop with a provided registry is the safe path
  and is unaffected.

  The warning is a detector, not a defence — it does not catch every vector, and the prop's JSDoc
  now names it as a trust boundary rather than describing it as a way to pass custom icons.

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
  - @grundtone/utils@3.0.0
  - @grundtone/icons@3.0.0
  - @grundtone/design-system@3.0.0

## 2.15.0 - 2026-07-13

### Minor Changes

- 366ae17: Add Slider component

  GTSlider: single and dual-thumb range input with pointer drag, keyboard navigation, ARIA slider
  pattern, vertical orientation, step snapping, and vanilla JS behavior.

### Patch Changes

- Updated dependencies [366ae17]
  - @grundtone/design-system@2.15.0

## 2.14.0 - 2026-07-13

### Minor Changes

- 7e77c0b: Add Image utilities, Figure, Carousel, Chart, and Error Page components

  **Image**: .img-fluid, .img-thumbnail, .img-cover, .img-contain CSS utilities. **Figure**:
  Semantic figure/figcaption with .figure CSS classes. **Carousel** (GTCarousel + GTCarouselSlide):
  Slide/fade transitions, continuous touch drag with rubber-band resistance, keyboard nav, autoplay
  with reduced-motion respect. Vanilla JS behavior included. **Chart** (GTChartContainer +
  GTChartLegend): 5 semantic color tokens (--chart-1 to --chart-5), chart-lib agnostic container
  with CSS custom properties per series. **Error Page** (GTErrorPage): Musical staff-line SVG
  illustrations per HTTP status code (404, 403, 500, 503). Auto-resolves title/description.

  Also adds vanilla JS behaviors for Tooltip, Toast, Stepper, and SearchField. Replaces manual
  ESLint globals with globals.browser package. Switches changeset changelog to
  @changesets/changelog-git.

### Patch Changes

- Updated dependencies [7e77c0b]
  - @grundtone/design-system@2.14.0

## 2.13.0 - 2026-07-13

### Minor Changes

- dbd9c2c: Add Table and Summary List components

  **Table** (`GTTable`): Data table with sorting, selection, responsive stacking, and variants
  (default, borderless, zebra, compact). Includes vanilla JS behavior for HTML-only usage.

  **Summary List** (`GTSummaryList` + `GTSummaryItem`): Key-value pair display with `<dl>`
  semantics, optional actions, and a card variant. Replaces the old `.structured-list` CSS.

### Patch Changes

- Updated dependencies [dbd9c2c]
  - @grundtone/design-system@2.13.0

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

### Patch Changes

- Updated dependencies
  [[`fc456bf`](https://github.com/grundtone/grundtone/commit/fc456bfc25e1263f3fc19140f8108698072c269d)]:
  - @grundtone/design-system@2.12.0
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

### Patch Changes

- Updated dependencies
  [[`c37762e`](https://github.com/grundtone/grundtone/commit/c37762e4ae7944dffc13d04de43a5b0ba83fcf32)]:
  - @grundtone/design-system@2.11.0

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

### Patch Changes

- Updated dependencies
  [[`200846b`](https://github.com/grundtone/grundtone/commit/200846b19a450ca48fc97919cf858989483c4318)]:
  - @grundtone/design-system@2.10.0

## 2.9.1 - 2026-03-21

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
  - @grundtone/design-system@2.9.0
  - @grundtone/icons@2.1.1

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
  [`8fc757a`](https://github.com/grundtone/grundtone/commit/8fc757a37e5cb862f4d6c48b8a1271088535ff6d),
  [`9cf5217`](https://github.com/grundtone/grundtone/commit/9cf52174c298cab51259a2ca948523eef26a1516)]:
  - @grundtone/design-system@2.8.0
  - @grundtone/utils@2.8.0

## 2.7.1 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`f41cfa6`](https://github.com/grundtone/grundtone/commit/f41cfa697d66f842719621865c8ddafe96cf3b25)]:
  - @grundtone/design-system@2.7.1

## 2.7.0 - 2026-03-21

### Patch Changes

- Updated dependencies
  [[`98a30f3`](https://github.com/grundtone/grundtone/commit/98a30f3c7786ac7425b5249740cb22e351874f16)]:
  - @grundtone/design-system@2.7.0

## 2.6.1 - 2026-03-21

### Patch Changes

- [`fd7b9e7`](https://github.com/grundtone/grundtone/commit/fd7b9e736af8c3b2964a8bb9089c55583c18f1ae)
  Thanks [@allanasp](https://github.com/allanasp)! - fix(accordion): improve accessibility — English
  defaults, sr-only show/hide labels, prefers-reduced-motion
- Updated dependencies
  [[`fd7b9e7`](https://github.com/grundtone/grundtone/commit/fd7b9e736af8c3b2964a8bb9089c55583c18f1ae)]:
  - @grundtone/design-system@2.6.1

## 2.6.0 - 2026-03-21

### Minor Changes

- [`a8f16af`](https://github.com/grundtone/grundtone/commit/a8f16af2101e8fddec6e5e7e08cf287ca76937f4)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTTabs with underline, segment, pill
  variants and slide transitions

### Patch Changes

- Updated dependencies
  [[`a8f16af`](https://github.com/grundtone/grundtone/commit/a8f16af2101e8fddec6e5e7e08cf287ca76937f4)]:
  - @grundtone/design-system@2.6.0

## 2.5.0 - 2026-03-21

### Minor Changes

- [`47eec5f`](https://github.com/grundtone/grundtone/commit/47eec5f72d7299faf3b97bfc32513d6df4ff9ea4)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTSelect, GTAutocomplete, GTAddressInput
  with DAWA integration

### Patch Changes

- Updated dependencies
  [[`47eec5f`](https://github.com/grundtone/grundtone/commit/47eec5f72d7299faf3b97bfc32513d6df4ff9ea4)]:
  - @grundtone/design-system@2.5.0

## 2.4.0 - 2026-03-21

### Minor Changes

- [`b24dbd9`](https://github.com/grundtone/grundtone/commit/b24dbd9a10bf80685d571ab69ff40ec1098fc9a6)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTAccordion with 3 variants, 3 transitions,
  animated RN expand/collapse

### Patch Changes

- Updated dependencies
  [[`b24dbd9`](https://github.com/grundtone/grundtone/commit/b24dbd9a10bf80685d571ab69ff40ec1098fc9a6)]:
  - @grundtone/design-system@2.4.0

## 2.3.0 - 2026-03-21

### Minor Changes

- [`f155ea5`](https://github.com/grundtone/grundtone/commit/f155ea5b91ab9e7393a96dc3654aa92b46210db5)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTDetails disclosure component with
  default, subtle, and card variants

### Patch Changes

- Updated dependencies
  [[`f155ea5`](https://github.com/grundtone/grundtone/commit/f155ea5b91ab9e7393a96dc3654aa92b46210db5)]:
  - @grundtone/design-system@2.3.0

## 2.2.0 - 2026-03-21

### Minor Changes

- [`d087e51`](https://github.com/grundtone/grundtone/commit/d087e51106acb475d92a51e063ce540a0ea41d47)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTBadge component, replace legacy .tag, fix
  AnchorLinks click highlight

### Patch Changes

- Updated dependencies
  [[`d087e51`](https://github.com/grundtone/grundtone/commit/d087e51106acb475d92a51e063ce540a0ea41d47)]:
  - @grundtone/design-system@2.2.0

## 2.1.0 - 2026-03-21

### Minor Changes

- [`36758db`](https://github.com/grundtone/grundtone/commit/36758db0b2b3823e5a71e5bc7b14ed80b7ee4a25)
  Thanks [@allanasp](https://github.com/allanasp)! - Add GTInput component with label, help text,
  error state, and accessibility support across all platforms. Includes generateId utility, SCSS
  element reset and component classes, Vue SFC with 27 tests, React Native component, docs for
  Vue/web/RN, demos, and playground examples.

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

- Updated dependencies
  [[`36758db`](https://github.com/grundtone/grundtone/commit/36758db0b2b3823e5a71e5bc7b14ed80b7ee4a25),
  [`1e90785`](https://github.com/grundtone/grundtone/commit/1e90785ab0b0ad5df1437a1b87e15db602582cd6),
  [`33219d3`](https://github.com/grundtone/grundtone/commit/33219d309b4ad6f56df0f02083a5730f5543a1d4),
  [`fe730ff`](https://github.com/grundtone/grundtone/commit/fe730ff700a9801f6985aa326d899fdb03e0f88f),
  [`c7e2fbe`](https://github.com/grundtone/grundtone/commit/c7e2fbed5d370449cb61e92b3bcade97897e0581)]:
  - @grundtone/utils@2.1.0
  - @grundtone/design-system@2.1.0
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

### Minor Changes

- [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26)
  Thanks [@allanasp](https://github.com/allanasp)! - Consolidate color system with core as single
  source of truth.

  - Rename shade-based tokens: `primaryHover` → `primaryLight`, `primaryActive` → `primaryDark`,
    etc.
  - Expand from 26 to 37 semantic color tokens (add `backgroundAlt`, `surfaceRaised`,
    `surfaceOverlay`, `textInverse`, `textPlaceholder`, `textDisabled`, `borderMedium`,
    `borderInverse`, status `*Dark` variants)
  - Fix value drift in design-system (`success: #28a745` → `#198754`, `info: #17a2b8` → `#0dcaf0`)
  - Remove duplicate semantic maps from design-system `_color-palette.scss` (raw palette retained)
  - Remove duplicate `$color-primary-*` variables from `_variables.scss`
  - Add background utility classes: `.bg-alt`, `.bg-surface`, `.bg-surface-alt`,
    `.bg-surface-raised`, `.bg-overlay`
  - Delete obsolete `theme.d.ts`
  - Add Colors documentation page with swatches and migration table

- [`7ed86fa`](https://github.com/grundtone/grundtone/commit/7ed86facc17a308f5532ff235fad5d94a37b044c)
  Thanks [@allanasp](https://github.com/allanasp)! - feat(theme): support separate light and dark
  theme config in ThemeProvider

  - Add `ThemeConfig` type: `Partial<Theme>` or `{ light?: Partial<Theme>; dark?: Partial<Theme> }`
  - ThemeProvider now applies mode-specific overrides when theme has `light`/`dark` keys
  - Backward compatible: single theme object still applies to both modes
  - Update docs: theme-configuration, installation, ThemeProvider README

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
  [[`4279eed`](https://github.com/grundtone/grundtone/commit/4279eed1b1395ab676ad20a7e443ccdabab57c61),
  [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26),
  [`51ecd83`](https://github.com/grundtone/grundtone/commit/51ecd8308f5da2f9b161424b81dee9e7dcf3118f),
  [`43ad018`](https://github.com/grundtone/grundtone/commit/43ad018020e8c7a7156d1a99a323f156966feff9),
  [`bb8563f`](https://github.com/grundtone/grundtone/commit/bb8563f95d51f36804d2b5fce88c0632d8f89e26),
  [`cd4c165`](https://github.com/grundtone/grundtone/commit/cd4c1659c34d925d5744502f01b8d8eb97d128c0),
  [`6a885a9`](https://github.com/grundtone/grundtone/commit/6a885a9d0ac1a0ee15647529b9bc998db7b5863f),
  [`765408b`](https://github.com/grundtone/grundtone/commit/765408b1334d695924e10d4f476ac85be9ee9530),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`8e5f24b`](https://github.com/grundtone/grundtone/commit/8e5f24b04c6bf8807069caa8ebc941584f165c31),
  [`434dbb6`](https://github.com/grundtone/grundtone/commit/434dbb6db98a36b64448b1a6064b8c86cd2e39c5),
  [`fda04b9`](https://github.com/grundtone/grundtone/commit/fda04b9badebeb214b0468b71fcc06c3c3a00a60),
  [`995f630`](https://github.com/grundtone/grundtone/commit/995f63062cd9dbb030b148d6d9a5f8b6e026fd20),
  [`dc5c1df`](https://github.com/grundtone/grundtone/commit/dc5c1df068373bd455d2a857874f366f28aacb2a),
  [`73b3572`](https://github.com/grundtone/grundtone/commit/73b3572d4b278c7972213f8d6a6f0e98c8516c85),
  [`9df8418`](https://github.com/grundtone/grundtone/commit/9df8418fbc5f4ec9637d67ba823f4709d0e0f587),
  [`7ed86fa`](https://github.com/grundtone/grundtone/commit/7ed86facc17a308f5532ff235fad5d94a37b044c),
  [`27c611f`](https://github.com/grundtone/grundtone/commit/27c611f19752d39182178a4e44d8942c090a18e7),
  [`611ce6e`](https://github.com/grundtone/grundtone/commit/611ce6e80d8588fd3c525061a2bc74e1ff585389),
  [`b538711`](https://github.com/grundtone/grundtone/commit/b538711d025c26a6eaaf7f56e2abdb3e003def1c)]:
  - @grundtone/design-system@2.0.0
  - @grundtone/core@2.0.0
  - @grundtone/utils@2.0.0

## 1.0.0 - 2025-12-31

### Major Changes

- [`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)
  Thanks [@allanasp](https://github.com/allanasp)! - Initial release of Grundtone design system with
  grid system, design tokens, Vue 3 components, and Nuxt module

### Patch Changes

- Updated dependencies
  [[`8174960`](https://github.com/allanasp/grundtone/commit/817496074311a1eee4da2f14603eb79e633636e5)]:
  - @grundtone/core@1.0.0
  - @grundtone/utils@1.0.0
