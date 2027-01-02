# @grundtone/mcp

## 0.5.41 - 2027-01-02

### Patch Changes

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

## 0.5.40 - 2027-01-01

### Patch Changes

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

## 0.5.39 - 2027-01-01

### Patch Changes

- [#602](https://github.com/30Blackbirds/grundtone/pull/602)
  [`634c141`](https://github.com/30Blackbirds/grundtone/commit/634c1417d2b426c52f716ecb85c05a9becde55cf)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTAutocomplete` no longer leaves a timer
  running when it is removed from the page just after losing focus.

## 0.5.38 - 2026-12-31

### Patch Changes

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

## 0.5.37 - 2026-12-31

### Patch Changes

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

## 0.5.36 - 2026-12-31

### Patch Changes

- [#593](https://github.com/30Blackbirds/grundtone/pull/593)
  [`22fb2ae`](https://github.com/30Blackbirds/grundtone/commit/22fb2aebaf8dec2f800a1184047030aa4d79af5e)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTTable` and `.table-wrapper--responsive`:
  set `--gt-table-label-width` to choose the width of the labels in stacked rows, so that long
  values get more room. The default is 35 %, as before

## 0.5.35 - 2026-12-30

### Patch Changes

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

## 0.5.34 - 2026-12-30

### Patch Changes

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

## 0.5.33 - 2026-12-30

### Patch Changes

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

## 0.5.32 - 2026-12-30

### Patch Changes

- [#583](https://github.com/30Blackbirds/grundtone/pull/583)
  [`c71a7dd`](https://github.com/30Blackbirds/grundtone/commit/c71a7dd7c4a25334491eb258c7b00e09f735c5e8)
  Thanks [@allanasp](https://github.com/allanasp)! - Add `GTSplitButton`: one main action joined to
  an arrow that opens a menu with others like it. Each half has its own name, focus and disabled
  state.

  `GTOverflowMenu`: `disabled`, and `trigger-class` to give the trigger the look of a button.

  `GTButton`: keeps its name for screen readers while `loading`.

## 0.5.31 - 2026-12-30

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

## 0.5.30 - 2026-12-30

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

## 0.5.29 - 2026-12-29

### Patch Changes

- [#571](https://github.com/30Blackbirds/grundtone/pull/571)
  [`42b6d20`](https://github.com/30Blackbirds/grundtone/commit/42b6d202edd7b25723e8a7b5542432540a619f6b)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTextarea`, `GTOtpInput` and `GTDatePicker`
  have `size`: `sm`, `md` or `lg`, as the other fields. The classes are `.textarea--sm`,
  `.textarea--lg`, `.otp-input--sm` and `.otp-input--lg`. The optional text of `GTSelect` looks as
  that of `GTInput`.

  Fixed: a space was missing between the label and the optional text of `GTInput` and `GTSelect`.

## 0.5.28 - 2026-12-29

### Patch Changes

- [#569](https://github.com/30Blackbirds/grundtone/pull/569)
  [`3b2c2b2`](https://github.com/30Blackbirds/grundtone/commit/3b2c2b210daf671627e476582f8651b488c10884)
  Thanks [@allanasp](https://github.com/allanasp)! - Add `GTItemPicker`: choose one item, or several
  in order, by searching for it. What is chosen is shown as a row with Change and a cross, and the
  search opens in the field. Slots `item`, `suggestion`, `note` and `panel`.

  `GTAutocomplete`: `autoHighlight` makes the first suggestion active at once, so that Enter chooses
  it. An arrow key opens a list again that Escape closed. Enter and the arrow keys are left to an
  input method while it is in use.

## 0.5.27 - 2026-12-29

### Patch Changes

- [#567](https://github.com/30Blackbirds/grundtone/pull/567)
  [`2199158`](https://github.com/30Blackbirds/grundtone/commit/219915878422c8c18704d9754bc308d1c3b4911c)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTInput` counts characters with `maxChars`,
  `counterText` and `overLimitText`, as `GTTextarea` does. The design system has `.input-count` for
  it.
  - `GTInput` takes a date and a time in one field with `type="datetime-local"`, and also `date` and
    `time`.
  - `min`, `max` and `step` are props of `GTInput`.

## 0.5.26 - 2026-12-29

### Patch Changes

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

## 0.5.25 - 2026-12-29

### Patch Changes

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

## 0.5.24 - 2026-12-29

### Patch Changes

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

## 0.5.23 - 2026-12-28

### Patch Changes

- [#555](https://github.com/30Blackbirds/grundtone/pull/555)
  [`c6f257b`](https://github.com/30Blackbirds/grundtone/commit/c6f257bbcca7dc329efed170dde27d6711c74565)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTBadge` can be `outlined`: a thin line and no
  fill, for places where a filled badge is too heavy. It works with every variant and keeps the
  size. Without Vue it is the class `.badge--outlined`.

## 0.5.22 - 2026-12-28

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

## 0.5.21 - 2026-12-28

### Patch Changes

- [#551](https://github.com/30Blackbirds/grundtone/pull/551)
  [`aa7ddd4`](https://github.com/30Blackbirds/grundtone/commit/aa7ddd42e838e3f2161a1730df523edc9571dcaa)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTextarea` can offer suggestions while
  writing: with `suggestions`, `@` opens a list of, for example, people to mention. New props
  `suggestions`, `trigger` and `suggestionsLabel`, event `select` and slot `suggestion`.

  Attributes that are not props, such as `maxlength` and `aria-*`, now go to the `<textarea>` and
  not to the element around it. `class`, `style`, `hidden`, `inert`, `data-*` and listeners stay
  where they were.

## 0.5.20 - 2026-12-28

### Patch Changes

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

## 0.5.19 - 2026-12-28

### Patch Changes

- [#543](https://github.com/30Blackbirds/grundtone/pull/543)
  [`fc1691e`](https://github.com/30Blackbirds/grundtone/commit/fc1691e936390400b644f4070cd2d801a5ed2bfa)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTDateInput`, `GTDatePicker` and `GTSlider`
  have `name`, so a form sends their value.
  - `GTToggle` with `name` now sends `on` with a form while it is on, as a checkbox does. Before,
    `name` sent nothing.
  - `GTCheckbox` has `errorText` and `required`, and `GTToggle` has `helpText` and `errorText`.

- [#545](https://github.com/30Blackbirds/grundtone/pull/545)
  [`1bf3734`](https://github.com/30Blackbirds/grundtone/commit/1bf373454c9bf51d8fdbcd5d08460a4d02bc1514)
  Thanks [@allanasp](https://github.com/allanasp)! - - A toast keeps its time in an app that
  switches off all animations, for example with `* { animation-duration: 1ms !important }` for
  reduced motion. It went away at once, or never.
  - An impatient click on a button that works for a while before it closes a dialog no longer
    reaches the page when the dialog closes.

## 0.5.18 - 2026-12-27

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

## 0.5.17 - 2026-12-27

### Patch Changes

- [#529](https://github.com/30Blackbirds/grundtone/pull/529)
  [`5768a24`](https://github.com/30Blackbirds/grundtone/commit/5768a248ea069748814c94b3ced53aa4118187c8)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTAppShell`: the page no longer scrolls past
  the shell. A label only for screen readers in the page's own content could push the sidebar and
  the top bar out of view. The body of `GTModal`, the body of a `GTCard` with `fill`, and the panes
  of `GTSplitPane` hold such labels too.

  Content with `position: absolute` in these parts is now placed against the part that scrolls, and
  no longer against the page, unless something inside it is positioned.

## 0.5.16 - 2026-12-27

### Patch Changes

- [#524](https://github.com/30Blackbirds/grundtone/pull/524)
  [`a0f08b7`](https://github.com/30Blackbirds/grundtone/commit/a0f08b78d03f93ba077d94e85044ac4937fbfd22)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTAddressInput` says so when the address
  service does not answer, instead of "No addresses found". Change the text with `searchErrorText`.
  The list no longer shows "No addresses found" for a moment while a newer search is running.

- [#524](https://github.com/30Blackbirds/grundtone/pull/524)
  [`a0f08b7`](https://github.com/30Blackbirds/grundtone/commit/a0f08b78d03f93ba077d94e85044ac4937fbfd22)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTRichText` gets its editor when `readonly` is
  turned off after the first render, and lets go of it when `readonly` is turned on.

## 0.5.15 - 2026-12-27

### Patch Changes

- [#521](https://github.com/30Blackbirds/grundtone/pull/521)
  [`0a2a3d4`](https://github.com/30Blackbirds/grundtone/commit/0a2a3d4a8c16ed186fbc0d0dfd2f696382b9d213)
  Thanks [@allanasp](https://github.com/allanasp)! - The description of `prefix` in
  `defineGrundtoneConfig` now says what it does: it changes the class names components write, but
  the built CSS only has `gt-`. To rename components, use the `prefix` option of the Nuxt module.

- [#522](https://github.com/30Blackbirds/grundtone/pull/522)
  [`65ae26e`](https://github.com/30Blackbirds/grundtone/commit/65ae26eb6594afb90dc3cafccf90e55f340d875f)
  Thanks [@allanasp](https://github.com/allanasp)! - Three fixes. `GTOverflowMenu` keeps the side
  `align` asks for when there is room, and changes side when the window or a scrolling panel would
  cut it off. `GTSearchField` fits containers narrower than 27 characters. A click while a `GTModal`
  or `GTDrawer` closes reaches the page under it.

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

## 0.5.14 - 2026-12-27

### Patch Changes

- [#518](https://github.com/30Blackbirds/grundtone/pull/518)
  [`f504dd5`](https://github.com/30Blackbirds/grundtone/commit/f504dd54106871c59eb07fa1044ac1581c53d8fa)
  Thanks [@allanasp](https://github.com/allanasp)! - A long list no longer makes the whole page
  scroll because of labels that only screen readers get. The label is now held by its component in
  GTStatusLamp, GTCheckList, GTCountdown, GTFileUpload, GTKbd, GTSpinner, GTAccordion,
  GTCheckboxGroup, GTNavLink, GTSummaryList, GTTable, GTTagInput and GTWeekCalendar, and in the same
  design-system classes.

## 0.5.13 - 2026-12-27

### Patch Changes

- [#514](https://github.com/30Blackbirds/grundtone/pull/514)
  [`15f0106`](https://github.com/30Blackbirds/grundtone/commit/15f010671fda83ab4228306122ca16aa44b45b2a)
  Thanks [@allanasp](https://github.com/allanasp)! - - `GTOtpInput` has `name`, which sends the
  whole code with a form as one value, and `required`, which needs every box filled.
  - A sticky `GTBulkActionBar` in a pane that scrolls by itself inside a `GTModal` is no longer cut
    off at the bottom.

- [#515](https://github.com/30Blackbirds/grundtone/pull/515)
  [`8fdc1b5`](https://github.com/30Blackbirds/grundtone/commit/8fdc1b529745e0c1a9e3348485e693e5832bef49)
  Thanks [@allanasp](https://github.com/allanasp)! - `formatDate` and `formatRelativeTime` read a
  moment in the reader's own time zone by default. The default was `Europe/Copenhagen`.

  To keep Danish time for everyone, or when a server renders the date, pass
  `timeZone: 'Europe/Copenhagen'`. Bare dates such as `'2027-06-30'` are not affected.

## 0.5.12 - 2026-12-27

### Patch Changes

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

## 0.5.11 - 2026-12-27

### Patch Changes

- [#510](https://github.com/30Blackbirds/grundtone/pull/510)
  [`d5e4f78`](https://github.com/30Blackbirds/grundtone/commit/d5e4f78a0cfabf6d7b67fe73c746b65782dcc33d)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTabs` scrolls its list so that the chosen
  tab is in view, when it is first shown and when the choice changes.

## 0.5.10 - 2026-12-27

### Patch Changes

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

## 0.5.9 - 2026-12-26

### Patch Changes

- [#502](https://github.com/30Blackbirds/grundtone/pull/502)
  [`8155060`](https://github.com/30Blackbirds/grundtone/commit/8155060b340abef28a3a65a2a2416af270b2b09c)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTSelect`, `GTAutocomplete`, `GTAddressInput`,
  `GTCheckbox`, `GTCheckboxGroup`, `GTRadioGroup`, `GTToggle`, `GTOtpInput` and `GTDatePicker` send
  `focus` and `blur`, so `useField` can validate them when they are left. A field with several parts
  sends each once, not between its parts.

  `GTPasswordInput` no longer sends `blur` in Safari when the password is shown or hidden.
  `GTDatePicker` moves focus to its calendar button after a day is chosen; before, focus was lost.

- [#503](https://github.com/30Blackbirds/grundtone/pull/503)
  [`7273751`](https://github.com/30Blackbirds/grundtone/commit/72737517d4e00d1c557c7447ff20b703fcd9c364)
  Thanks [@allanasp](https://github.com/allanasp)! - `formatRelativeTime` says how long ago or how
  far ahead a moment is: "3 days ago", "in 2 hours", "now". It works in every locale without texts
  of your own, and writes the date from seven days away.

- [#504](https://github.com/30Blackbirds/grundtone/pull/504)
  [`38543b1`](https://github.com/30Blackbirds/grundtone/commit/38543b1767046e4f26870d7a7f4e6ad8592b6da5)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTagInput` is a field for a list of short
  values such as codes, keywords or addresses. Values are typed or pasted ("da, en" gives two),
  checked one by one with `validate`, limited with `max`, never repeated and kept in order.
  Suggestions are optional.

## 0.5.8 - 2026-12-26

### Patch Changes

- [#499](https://github.com/30Blackbirds/grundtone/pull/499)
  [`94e5d39`](https://github.com/30Blackbirds/grundtone/commit/94e5d396598980995f71772ab14245b2a7b1d281)
  Thanks [@allanasp](https://github.com/allanasp)! - The documented classes `.img-fluid`,
  `.img-thumbnail`, `.img-cover`, `.img-contain`, `.gt-icon` and `.gt-icon--xs` to `.gt-icon--2xl`
  are now in the built CSS. They were documented, but missing from it.

## 0.5.7 - 2026-12-26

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

## 0.5.6 - 2026-12-26

### Patch Changes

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

## 0.5.5 - 2026-12-26

### Patch Changes

- [#491](https://github.com/30Blackbirds/grundtone/pull/491)
  [`8d4c530`](https://github.com/30Blackbirds/grundtone/commit/8d4c5307f5e6e7d40fe0915ab74276cc20114d15)
  Thanks [@allanasp](https://github.com/allanasp)! - New `GTCopyBox`: a value to copy and pass on,
  such as a new key or an invitation's link. It has a heading, a value that wraps, a copy button and
  a hint. When the browser refuses the clipboard, the value is selected and the box says what to do.

  New `GTCopyButton`: the button on its own, for a value that is already on the page.

  `GTCodeBlock` says "Could not copy" when the browser refuses the clipboard, where it used to say
  nothing. The text is the new `failedText` prop.

## 0.5.4 - 2026-12-25

### Patch Changes

- [#486](https://github.com/30Blackbirds/grundtone/pull/486)
  [`d6cf77a`](https://github.com/30Blackbirds/grundtone/commit/d6cf77a4ea2e528122b05b06cc9d594e345bb1bd)
  Thanks [@allanasp](https://github.com/allanasp)! - Escape closes a modal after a click inside it.
  A click on text in `GTModal` or `GTCommandPalette`, or on a button in Safari, moved focus to the
  page behind the dialog, and Escape and Tab stopped working there. The dialog now keeps the focus.

  `createFocusTrap` and the modal behaviour of `@grundtone/design-system` also bring focus back when
  Safari passes over the buttons and Tab leaves the dialog, and they hold focus in a dialog that has
  nothing to focus.

## 0.5.3 - 2026-12-25

### Patch Changes

- [#481](https://github.com/30Blackbirds/grundtone/pull/481)
  [`2c1aae3`](https://github.com/30Blackbirds/grundtone/commit/2c1aae3ff915e93b4b42e816b06c5b5e229a32ae)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTTable` has `reorderable`: rows are put in
  order by dragging their grip, with Alt+Up / Alt+Down on it, or with Move up / Move down buttons.
  Bind `v-model:rows` to take the new order. It works together with selection, cell editing and
  stacked rows.

## 0.5.2 - 2026-12-25

### Patch Changes

- [#478](https://github.com/30Blackbirds/grundtone/pull/478)
  [`52731e3`](https://github.com/30Blackbirds/grundtone/commit/52731e30c1f5a9432e4e619b762e8037bd4f2395)
  Thanks [@allanasp](https://github.com/allanasp)! - - The dialog defaults can carry `closeLabel`,
  so a translated app names the close button of every dialog once.
  - `GTTabs` has `beforeChange`, asked before another tab is chosen. Return `false`, or a promise of
    it, to stay, for example while a dialog asks about unsaved changes.
  - `GTSortableList` has `selected`, which marks a row, and `hideMoves`, which leaves out the Move
    up and Move down buttons. The grip and its keys keep working.

## 0.5.1 - 2026-12-25

### Patch Changes

- [#477](https://github.com/30Blackbirds/grundtone/pull/477)
  [`9cdb9d9`](https://github.com/30Blackbirds/grundtone/commit/9cdb9d94d796541b6a58f45d51554ecd8fc18496)
  Thanks [@allanasp](https://github.com/allanasp)! - `GTConfirmDialog` has `confirmDisabled`, which
  keeps the confirm button disabled until the parent allows it, for example until a name is typed in
  the default slot. Cancel, Escape and close keep working. `initialFocus` puts the focus in a field
  when the dialog opens, as on `GTModal`.

## 0.5.0 - 2026-12-25

### Minor Changes

- [#475](https://github.com/30Blackbirds/grundtone/pull/475)
  [`37b4610`](https://github.com/30Blackbirds/grundtone/commit/37b4610996fdedc874bbc51c8a77b0edfb133dae)
  Thanks [@allanasp](https://github.com/allanasp)! - The server now covers the whole design system.
  Three new tools: `grundtone_search_css` finds the CSS classes, with declarations, breakpoint
  prefixes and optional custom properties; `grundtone_search_scss` finds the SCSS mixins and
  functions; `grundtone_search_exports` finds the helper functions, composables, constants and types
  of `@grundtone/utils`, `@grundtone/core` and `@grundtone/vue`, with signatures.
  `grundtone_list_tokens` also gives the dark value of each colour. A search puts a match in the
  name before one in the description. `typescript` is no longer installed with the package.

### Patch Changes

- [#474](https://github.com/30Blackbirds/grundtone/pull/474)
  [`9d8c65f`](https://github.com/30Blackbirds/grundtone/commit/9d8c65fabc69fa2ceba919e18bcee55a5fc02ffb)
  Thanks [@allanasp](https://github.com/allanasp)! - The catalog knows the window card options of
  `GTCard` (`closable`, `closePosition`, `closeIcon`, `closeLabel`, `titleAlign`, `fill` and the
  `close` event), `raised` on `GTButton` and the `--button-raise` token.

## 0.4.2 - 2026-12-25

### Patch Changes

- [#467](https://github.com/30Blackbirds/grundtone/pull/467)
  [`edff60a`](https://github.com/30Blackbirds/grundtone/commit/edff60a0fff0d70de1655b9f4a32be79161fe7a0)
  Thanks [@allanasp](https://github.com/allanasp)! - Raise the runtime dependencies: Tiptap 3.35.3
  in `@grundtone/vue`, `@nuxt/kit` 4.7.1 in `@grundtone/nuxt` and the MCP SDK 1.32.3 in
  `@grundtone/mcp`. No API changes.

## 0.4.1 - 2026-12-23

### Patch Changes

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

## 0.4.0 - 2026-12-23

### Minor Changes

- [#453](https://github.com/30Blackbirds/grundtone/pull/453)
  [`10ba3cf`](https://github.com/30Blackbirds/grundtone/commit/10ba3cf53fcc75539aeedcc8e0ed036af5762f25)
  Thanks [@allanasp](https://github.com/allanasp)! - Describe more of each component.
  `grundtone_get_component` now also returns slots with their scope, events with their payload, prop
  defaults, members exposed on a template ref, `--gt-*` custom properties and a link to the docs
  page. Each component gets its own props: `GTTabs` no longer lists the `id` of `GTTabPanel`.
  `GrundtoneThemeProvider` is in the catalog. The new tool `grundtone_search_icons` searches and
  lists the names in `@grundtone/icons`. The server reports its real version.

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

## 0.3.2 - 2026-12-22

### Patch Changes

- [#434](https://github.com/30Blackbirds/grundtone/pull/434)
  [`3ff40bb`](https://github.com/30Blackbirds/grundtone/commit/3ff40bb32c362c0859019f9a49ef6f51811d7c84)
  Thanks [@allanasp](https://github.com/allanasp)! - The component catalog names each component's
  source folder (`folder`), so tools can group the components that share a folder, such as
  `GTAccordion` and `GTAccordionItem`.

  Slot scope types such as `MenuBarLabelSlotProps` no longer show up as props in the catalog.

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

## 0.3.1 - 2026-12-21

### Patch Changes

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

## 0.3.0 - 2026-12-21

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

### Patch Changes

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

## 0.2.8 - 2026-12-21

### Patch Changes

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

## 0.2.7 - 2026-12-19

### Patch Changes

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

## 0.2.6 - 2026-12-19

### Patch Changes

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

- [#354](https://github.com/30Blackbirds/grundtone/pull/354)
  [`82b8601`](https://github.com/30Blackbirds/grundtone/commit/82b860153b6ab6f8b2e08fe589d0f8df9eb942c5)
  Thanks [@allanasp](https://github.com/allanasp)! - Point the repository URLs and the licence
  copyright line at the new project name.

## 0.2.5 - 2026-11-07

### Patch Changes

- [#310](https://github.com/KlangHaus/grundtone/pull/310)
  [`a0238ca`](https://github.com/KlangHaus/grundtone/commit/a0238ca64b9c1870b5d1bd70034e3c2302600381)
  Thanks [@dependabot](https://github.com/apps/dependabot)! - Raise dependency ranges:
  `@grundtone/mcp` now requires `@modelcontextprotocol/sdk` ^1.32.2 (was ^1.18.0), and
  `@grundtone/nuxt` now requires `@nuxt/kit` ^4.6.4 (was ^4.6.2) and builds and tests against Nuxt
  4.6.4.

## 0.2.4 - 2026-11-06

### Patch Changes

- [#286](https://github.com/KlangHaus/grundtone/pull/286)
  [`9bab261`](https://github.com/KlangHaus/grundtone/commit/9bab261a1394b4d3141008331d571376dfe420ee)
  Thanks [@allanasp](https://github.com/allanasp)! - Raise the zod floor to 4.6.6 for
  GHSA-mrhx-c7xc-m3w5 (high).

## 0.2.3 - 2026-09-28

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

## 0.2.2 - 2026-09-24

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

## 0.2.1 - 2026-08-28

### Patch Changes

- [#162](https://github.com/KlangHaus/grundtone/pull/162)
  [`ed9c11c`](https://github.com/KlangHaus/grundtone/commit/ed9c11c4f5aa83b1371c27807e03271f45ccd3db)
  Thanks [@allanasp](https://github.com/allanasp)! - The catalog now lists every component a
  directory exports, not just the first, and search matches words separately instead of the whole
  query as one string.

- [#161](https://github.com/KlangHaus/grundtone/pull/161)
  [`5f2a896`](https://github.com/KlangHaus/grundtone/commit/5f2a89658a2726f985d65aa5304726720ca975ef)
  Thanks [@allanasp](https://github.com/allanasp)! - Adds the `repository` field, without which npm
  rejects the publish: OIDC provenance validates that the package's declared repository matches the
  attestation, and an empty field cannot match.
