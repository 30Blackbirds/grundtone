# @grundtone/vue

Vue 3 component library for the Grundtone design system. In Nuxt, all components and composables are
auto-imported via `@grundtone/nuxt`.

## Installation

```bash
npm install @grundtone/vue @grundtone/design-system
```

```vue
<script setup>
  import { GTButton, GTInput } from '@grundtone/vue';
</script>
```

## Texts and languages

All built-in texts are English by default, each overridable by a prop (functions for texts with a
value, e.g. `removeLabel`, `counterText`). `locale` (default `en`): `GTDatePicker`, `GTFileUpload`,
`GTTable`. The MCP server reads the defaults from `withDefaults`.

## Attributes on fields

On `GTInput`, `GTTextarea`, `GTSelect`, `GTPasswordInput`, `GTAutocomplete` (and `GTAddressInput`),
`GTCheckbox`, `GTToggle`, `GTSearchField`, `GTSlider`, `GTFileUpload`, `GTTagInput` and
`GTDatePicker`, attributes that are not props (`pattern`, `form`, `aria-*`) go to the control.
`class`, `style`, `hidden`, `inert`, `data-*` and listeners stay on the frame. New fields with one
control: `inheritAttrs: false` and `useControlAttrs`, and a row in `field-attributes.test.ts`. A
search field also keeps `action` and the landmark's name on its form; a slider keeps `id` on its
frame; a file upload keeps `name`, as its input is always empty. Set `aria-invalid` with `invalid()`
from `useControlAttrs`: the field's own error wins, then the consumer's.

## Components

### Atoms

| Component         | v-model                      | Key Props                                                                                                                                                                                                                                                                                        |
| ----------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GTAutocomplete`  | `string`                     | `suggestions`, `size`, `label`, `helpText`, `errorText`, `loading`, `minChars`, `autoHighlight`, `clearable`, `mark`, `failed`, `noResultsText`, `loadingText`. Slots `suggestion`, `clear`, `foot`                                                                                              |
| `GTAvatar`        | —                            | `name`, `initials`, `src`, `alt`, `size` (xs/sm/md/lg/xl), `shape` (circle/square), `decorative`. Falls back to initials if the photo fails                                                                                                                                                      |
| `GTBackLink`      | —                            | `href`, `label` (both required)                                                                                                                                                                                                                                                                  |
| `GTBackToTop`     | —                            | `label`, `threshold` (viewport heights), `smooth`                                                                                                                                                                                                                                                |
| `GTBadge`         | —                            | `variant` (info/success/warning/error/neutral), `outlined`, `size` (sm/md), `dot`, `icon`                                                                                                                                                                                                        |
| `GTButton`        | —                            | `variant` (primary/secondary/outlined/negative/unstyled/link), `size` (sm/md/lg), `rounded`, `loading`, `block`, `as` (tag or component)                                                                                                                                                         |
| `GTCheckbox`      | `boolean`                    | `label`, `helpText`, `disabled`, `name`. Emits `focus`, `blur`                                                                                                                                                                                                                                   |
| `GTCheckList`     | —                            | `items` (`{ text, ok }[]`, required), `okLabel` (default `'Can'`), `notOkLabel` (default `'Cannot'`), `size` (sm/md)                                                                                                                                                                             |
| `GTCluster`       | —                            | `gap` (none/xs/sm/md/lg/xl/2xl/3xl), `align` (start/center/end/baseline/stretch), `justify` (start/center/end/between), `as`                                                                                                                                                                     |
| `GTCodeBlock`     | —                            | `code` (required), `language`, `label`, `copyable`, `copyLabel`, `copiedLabel`, `copyText`, `copiedText`, `failedText`                                                                                                                                                                           |
| `GTCopyButton`    | —                            | `value`, `copyText`, `copiedText`, `failedText`, `variant`, `size` (as GTButton). Emits `copied`, `failed`. Exposes `focus()`                                                                                                                                                                    |
| `GTCountdown`     | —                            | `seconds` or `until`, `paused`, `announceInterval`, `announceAt`. Emits `done`, `tick`. Slots: default `{ time, remaining }`, `done`                                                                                                                                                             |
| `GTDateInput`     | `{ day, month, year }`       | `size`, `label`, `helpText`, `errorText`, `required`, `disabled`, `dayLabel`, `monthLabel`, `yearLabel`, `autocomplete`                                                                                                                                                                          |
| `GTDetails`       | —                            | `summary` (required), `variant` (default/subtle/card), `open`                                                                                                                                                                                                                                    |
| `GTDivider`       | —                            | `label` (or default slot), `spacing` (none/xs/sm/md/lg/xl/2xl/3xl)                                                                                                                                                                                                                               |
| `GTDropZone`      | —                            | `accept`, `disabled`, `as`. Emits `files`, `rejected` (File[]). Slot `{ dragging }`. Logic in `useFileDrop`                                                                                                                                                                                      |
| `GTFileUpload`    | —                            | `label`, `accept`, `maxSize`, `multiple`, `uploads` (`{ id, name, progress, error, retryable }[]`), `compact` (a button in place of the drop zone) + `buttonText`, `dropText`, `browseText`, `maxSizeLabel`, `acceptLabel`, …, `locale`. Slot `drop-text`. Emits `change`, `error`, `retry` (id) |
| `GTFocusPoint`    | `{ x, y } \| null`           | `src`, `alt`, `label`, `hint`, `disabled`, `valueText`. Helpers `focusToObjectPosition`, `pointFromEvent`                                                                                                                                                                                        |
| `GTIcon`          | —                            | `name`, `size` (xs/sm/md/lg/xl/2xl), `label`, `color`                                                                                                                                                                                                                                            |
| `GTIconButton`    | —                            | `icon`, `label` (both required; `label` is the accessible name and the tooltip), `variant` (as GTButton, no link), `size`, `disabled`, `loading`, `tooltipPosition`. `aria-pressed` gives it a pressed look. Emits `click`. Exposes `focus()`                                                    |
| `GTInput`         | `string`                     | `type`, `size`, `label`, `helpText`, `errorText`, `required`, `disabled`, `readonly`, `prefix`, `suffix`, `width`, `charWidth`, `maxChars` (counter), `min`/`max`/`step`, `inputmode`; `type` also `datetime-local`                                                                              |
| `GTKbd`           | —                            | `keys` (`'mod+k'` or array), `label`, `keyNames`, `platform` (auto/apple/other; auto = non-Apple on SSR, detected after mount), `size`                                                                                                                                                           |
| `GTMeter`         | —                            | `value` (required), `max`, `variant`, `tone`, `accent`, `thresholds`, `direction`, `label`                                                                                                                                                                                                       |
| `GTOtpInput`      | `string`                     | `length`, `label`, `helpText`, `errorText`, `digitLabel`, `name`, `required`, `disabled`. Emits `focus`, `blur` for the whole field                                                                                                                                                              |
| `GTPasswordInput` | `string`                     | `label`, `helpText`, `errorText`, `size`, `required`, `disabled`, `autocomplete`, `showLabel`, `hideLabel`, `name`                                                                                                                                                                               |
| `GTSelect`        | `string`                     | `options` (required), `size`, `label` or `ariaLabel`, `helpText`, `errorText`, `placeholder`                                                                                                                                                                                                     |
| `GTSkeleton`      | —                            | `shape` (text/block/circle), `lines` (text), `width`, `height` (block). Hidden from screen readers: put `aria-busy` on the element around it                                                                                                                                                     |
| `GTSkipLink`      | —                            | `href` (default `'#main'`). Slot: link text. Hidden until keyboard focus.                                                                                                                                                                                                                        |
| `GTSlider`        | `number \| [number, number]` | `min`, `max`, `step`, `range`, `orientation`, `disabled`, `label`, `showValue`, `minimumThumbLabel`, `maximumThumbLabel`                                                                                                                                                                         |
| `GTSpinner`       | —                            | `size`, `variant`, `text`, `backdrop`, `ariaLabel`                                                                                                                                                                                                                                               |
| `GTStack`         | —                            | `gap` (none/xs/sm/md/lg/xl/2xl/3xl), `as`                                                                                                                                                                                                                                                        |
| `GTStatusLamp`    | —                            | `state` (ok/warning/error/idle/busy/scheduled), `label` (or default slot), `labelHidden`, `stateLabel`, `pulse` (busy only), `size` (sm/md)                                                                                                                                                      |
| `GTTag`           | `selected`                   | `label` (required), `value`, `icon`, `selected` (given = toggle button with `aria-pressed`), `dismissible`, `removeLabel`, `size` (sm/md), `shape` (pill/square). Emits `click`, `dismiss`                                                                                                       |
| `GTTextarea`      | `string`                     | `label`, `helpText`, `errorText`, `rows`, `maxChars`, `counterText(remaining, max)`, `overLimitText(over, max)`, `suggestions` + `trigger` (`@select`, slot `suggestion`); other attributes go to the `<textarea>`                                                                               |
| `GTToggle`        | `boolean`                    | `label`, `size`, `disabled`                                                                                                                                                                                                                                                                      |
| `GTTooltip`       | —                            | `content` (required), `position` (top/bottom/left/right), `trigger`, `delay`. The slot is what it describes                                                                                                                                                                                      |

### Molecules

| Component                            | v-model                | Key Props                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------ | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GTAccordion` + `GTAccordionItem`    | —                      | `variant` (default/bordered/card), `transition`, `showToggleAll`; item: `heading` (required), `open`                                                                                                                                                                                                                                                                                                                                                            |
| `GTAddressInput`                     | `string`               | `type` (adresse/vejnavn/postnummer), `size`, `label`, `helpText`, `errorText`, `noResultsText`, `searchErrorText`                                                                                                                                                                                                                                                                                                                                               |
| `GTAlert`                            | —                      | `variant` (info/success/warning/error, required), `heading`, `icon`, `dismissible`                                                                                                                                                                                                                                                                                                                                                                              |
| `GTAnchorLinks`                      | —                      | `items` (required), `heading`, `activeHighlight`                                                                                                                                                                                                                                                                                                                                                                                                                |
| `GTAppShell`                         | `collapsed`            | `sidebarWidth`, `railWidth`, `breakpoint`, `navLabel`, `skipLinkLabel`, `mainId`, `toasts`. Slots `sidebar`, `topbar`, default                                                                                                                                                                                                                                                                                                                                  |
| `GTBreadcrumb`                       | —                      | `items` (`{ label, href, to, value }[]`, required; `value` makes a button), `separator`. Emits `select(item, index)`                                                                                                                                                                                                                                                                                                                                            |
| `GTBulkActionBar`                    | —                      | `count`, `label` (both required), `state`, `message`, `selectionKey`, `position` (fixed/sticky), `clearLabel`. Emits `clear`; the parent clears the selection                                                                                                                                                                                                                                                                                                   |
| `GTCard`                             | —                      | `title` (required), `variant` (raised/bordered/flat/window), `nav`, `href`, `horizontal`, `image`, `headingLevel` (default 3), `titleNote` (window), slot `titlebar`                                                                                                                                                                                                                                                                                            |
| `GTCarousel` + `GTCarouselSlide`     | `number`               | `autoplay`, `interval`, `loop`, `fade`, `showControls`, `showIndicators`, `pauseOnHover`, `ariaLabel`, labels. Slots default, `prev`, `next`                                                                                                                                                                                                                                                                                                                    |
| `GTBarChart`                         | —                      | `items` (`{ label, value, tick }[]`) and `label` (required), `marked` (index), `height`, `axis`, `formatValue`, `locale`, `emptyText`, `labelHeader`, `valueHeader`. One series, from zero; no chart library                                                                                                                                                                                                                                                    |
| `GTChartContainer` + `GTChartLegend` | —                      | `config` (required), `ariaLabel`; legend: `keys`. Works with any chart library                                                                                                                                                                                                                                                                                                                                                                                  |
| `GTCheckboxGroup`                    | `string[]`             | `options` (required), `name`, `label`, `helpText`, `errorText`, `required`, `requiredLabel`, `disabled`. Slots `content-*`                                                                                                                                                                                                                                                                                                                                      |
| `GTCommandPalette`                   | `open`, `query`        | `groups` (`{ label, items: { id, title, detail, icon, disabled }[] }[]`), `filter`, `loading`, `error`, `searchIcon`, `keyNames`, look as GTModal. Emits `select`. Slots `item-trailing`, `footer`. `useCommandPaletteShortcut(open, keys?)`                                                                                                                                                                                                                    |
| `GTConfirmDialog`                    | `open`                 | `title`, `message`, `confirmLabel`, `cancelLabel`, `destructive`, `confirmDisabled`, `loading`; `variant`, `transition`, `closePosition`, `closeIcon`, `titleAlign`, `initialFocus` as GTModal. Emits `confirm`, `cancel`                                                                                                                                                                                                                                       |
| `GTCookieMessage`                    | —                      | `heading`, `acceptLabel`, `rejectLabel`, `settingsLabel`, `persistent`                                                                                                                                                                                                                                                                                                                                                                                          |
| `GTCopyBox`                          | —                      | `value`, `heading`, `hint`, `copyText`, `copiedText`, `failedText`, `failedHint`, `variant` (as GTButton). Emits `copied`, `failed`. Exposes `focus()`                                                                                                                                                                                                                                                                                                          |
| `GTDrawer`                           | `open`                 | `side`, `size`, `modal` (`false` leaves the page usable), `ariaLabel`. Emits `close`                                                                                                                                                                                                                                                                                                                                                                            |
| `GTEmptyState`                       | —                      | `title` (required), `text`, `icon`, `headingLevel` (2–6), `live` (opt-in `role="status"`). Default slot: actions                                                                                                                                                                                                                                                                                                                                                |
| `GTErrorPage`                        | —                      | `code` (gives title and text), `title`, `description`, `showHomeLink`, `homeHref`, `homeLabel`, `illustrationLabel`, `debug`. Slots `illustration`, `actions`, default                                                                                                                                                                                                                                                                                          |
| `GTFolderList`                       | —                      | `items` (`{ id, name, count }[]`), `current` (null = All), `allLabel`, `allCount`. Emits `select`, `drop`. Slot `actions`                                                                                                                                                                                                                                                                                                                                       |
| `GTHero`                             | —                      | `title`, `subtitle`, `align`, `background`, `headingLevel`. Slots `eyebrow`, `title`, `subtitle`, `actions`, `visual`                                                                                                                                                                                                                                                                                                                                           |
| `GTItemPicker`                       | `T[]`                  | `suggestions` (`{ value, label, description, errorText, helpText }[]`), `multiple`, `max`, `loading`, `readonly`, `name`, `searchLabel`, `chooseText`, `changeText`. Always a list, also for one. `find` (async; waits, drops late answers, shows errors) in place of `suggestions`/`loading`/`failed`. `compact` for one line (`clearLabel`), `markMatch`. Emits `search` (`''` when opened). Slots `item`, `suggestion`, `actions`, `remove`, `note`, `panel` |
| `GTMediaGrid` + `GTMediaTile`        | `selected`             | `items` (`{ id, name, src, focus, objectPosition, … }`), `multiple`, `clickMode` and `enterMode` (only/toggle), `columns`, `loading`, `skeletonCount`, `draggable`, `label`. Emits `dragstart`. Slots `icon`, `badge`                                                                                                                                                                                                                                           |
| `GTMenuBar`                          | —                      | `menus` (`{ label, value, items }[]`; item: `label`, `shortcut`, `shortcutLabel`, `checked`, `disabled`, `danger`, `icon`, `href`, `onSelect`, or `{ separator: true }`), `ariaLabel`. Emits `select` (item, menu). Slots `start`, `label`, `end`                                                                                                                                                                                                               |
| `GTModal`                            | `open`                 | `title`, `variant` (default/window), `closePosition`, `closeIcon` (cross/box), `titleAlign`, `size` (sm/md/lg/full), `transition`, `persistent`, `initialFocus`. Slots `titlebar`, `footer`. Escape stops at the topmost                                                                                                                                                                                                                                        |
| `GTNavLink` + `GTNavList`            | `expanded`             | `label`, `href`, `to` + `as`, `icon`, `current`, `currentType`, `dot`, `dotLabel`, `children`, `collapsible` (false: always open, a heading without `href`/`to`), `toggleLabel`. Slots `children`, `actions`                                                                                                                                                                                                                                                    |
| `GTSplitButton`                      | —                      | `items`, `groups` (as GTOverflowMenu), `menuLabel` (name of the arrow), `variant` (as GTButton, no link), `size`, `disabled` (main), `menuDisabled`, `loading` (main), `raised`, `block`. Attributes go to the main button. Emits `click` (main), `select`                                                                                                                                                                                                      |
| `GTOverflowMenu`                     | `open` (optional)      | `items` (`label`, `value`, `href`, `target`, `rel`, `danger`, `disabled`, `active`, `description`, `avatar`, `current`, `dot`, `icon`, `hint`, `hintLabel`, `checked`), `groups`, `label`, `disabled`, `triggerClass`, `align`, `dotLabel`, `triggerDot`. Slots `trigger`, `footer`                                                                                                                                                                             |
| `GTPageHeader`                       | —                      | `title`, `description`, `level` (1-6, default 1); no heading without a title or `title` slot. Slots `default` (actions), `title`, `description`. Actions wrap below the title on narrow screens                                                                                                                                                                                                                                                                 |
| `GTPagination`                       | `page`                 | `page` (1-based), `pageSize`, `total`, `showPages`, `siblings`, `ariaLabel`, `ofLabel`, `previousLabel`, `nextLabel`, `pageAriaLabel` (`{page}`). English defaults (`1–25 of 240`). Emits `update:page`. Slot `default` `{ from, to, total }`                                                                                                                                                                                                                   |
| `GTPopover`                          | `open` (optional)      | `label`, `panelLabel`, `disabled`, `variant`, `size`, `triggerClass`, `position` (top/bottom), `align` (left/center/right), `initialFocus`. Attributes go to the trigger. Slots `trigger` `{ open }`, `default` `{ close }`. Lies in the top layer, over a modal too                                                                                                                                                                                            |
| `GTContextMenu`                      | —                      | `items`, `groups` (as GTOverflowMenu), `ariaLabel`, `disabled`, `dotLabel`. Slot `default`: what it is about. Emits `open` (the element pressed, before it shows), `close`, `select`. Never the only way to an action                                                                                                                                                                                                                                           |
| `GTToggleGroup`                      | `string` or `string[]` | `options` (required; `value`, `label`, `icon`, `disabled`), `ariaLabel` (always give it one), `multiple`, `size`, `iconOnly`, `block`, `disabled`, `name`. Radio buttons or checkboxes                                                                                                                                                                                                                                                                          |
| `GTRadioGroup`                       | `string`               | `options` (required), `name`, `label`, `helpText`, `errorText`, `required`, `disabled`. Slots `content-*`                                                                                                                                                                                                                                                                                                                                                       |
| `GTRichText`                         | `JSONContent \| null`  | `features`, `placeholder`, `readonly`, `disabled`, `error`, `ariaLabel`, `labels`. Emits `update:html` (output only)                                                                                                                                                                                                                                                                                                                                            |
| `GTSearchField`                      | `string`               | `size` (sm/md/lg), `debounce` (ms), `suggestions` (makes the input a `combobox`; without it a plain search input), `label`, `buttonLabel`. Emits `submit`                                                                                                                                                                                                                                                                                                       |
| `GTSortableList`                     | `T[]`                  | `items`, `itemKey` (default `id`), `itemText`, `disabled`, `hideDisabled`, `selected`, `hideMoves`, `arrowKeys`, `ariaLabel`, `moveUpLabel`, `moveDownLabel`, `handleLabel`, `announce` (English defaults). Emits `reorder` (`{ from, to, item, items }`). Slots `item`, `actions`. Exposes `move(from, to)`                                                                                                                                                    |
| `GTSplitPane`                        | `size`, `collapsed`    | `orientation` (horizontal = side by side/vertical), `unit` (%/px), `defaultSize`, `min`, `max`, `endMin`, `endMax`, `step`, `collapsible`, `persistKey`, `stackBelow`, `label`. Slots `start`, `end`                                                                                                                                                                                                                                                            |
| `GTStepper`                          | `activeStep`           | `steps` (required), `allClickable`, `simple`, `simpleLabel`                                                                                                                                                                                                                                                                                                                                                                                                     |
| `GTSummaryList` + `GTSummaryItem`    | —                      | `variant`, `title`, `titleTag`; item: `label` (required), `action`, `actionLabel`. Item emits `action`; slot `actions` in both                                                                                                                                                                                                                                                                                                                                  |
| `GTTable`                            | `number[]`             | `columns` (`editable`, `labelHidden`), `rows`, `loading`, `skeletonRows`, `emptyText`, `selectable`, `sortBy`, `reorderable` (`v-model:rows`, `rowKey`, `hideMoves`, `arrowKeys`; exposes `move(from, to)`). Emits `edit` (`fail(message)`), `reorder`. Slots `cell-{key}`, `edit-{key}`, `empty`, `footer`                                                                                                                                                     |
| `GTTabs` + `GTTabPanel`              | `string`               | `tabs` (required), `variant` (underline/segment/pill), `orientation`, `listPosition` (start/end when vertical), `iconOnly` (label as tooltip and name), `beforeChange` (return `false` to stay); slots `trailing`, `after-list`; panel: `id` (required)                                                                                                                                                                                                         |
| `GTTagInput`                         | `string[]`             | `validate(value)` (error text or nothing), `max`, `v-model:text` (typed or refused, not a value yet: do not save while it is not empty), `separator`, `suggestions`, `label`, `helpText`, `errorText`, `size`, `shape` (as GTTag), `name`, `removeLabel`, `addedText`, `removedText`, `duplicateText`, `maxText`. Enter, comma, paste and leaving the field add; wrong values stay in the field                                                                 |
| `GTToastContainer` + `GTToast`       | —                      | Once per app: `position`, `visibleToasts`, `richColors`, `expand`, `closeLabel`. Show toasts with `useToast`, not with `GTToast`                                                                                                                                                                                                                                                                                                                                |
| `GTTreeView`                         | `expanded`, `selected` | `items` (`{ id, label, icon, children, badge, modified, favourite }[]`), `toggleOn` (`row`, or `chevron` to choose without folding), `label`, `modifiedLabel`, `favouriteLabel`, `favouriteIcon`, `actionsLabel`. Emits `select`, `toggle`. Slots `actions`, `marker`                                                                                                                                                                                           |
| `GTWeekCalendar`                     | `date`, `view`         | `events` (`{ id, start, end, title, subtitle, tag, state, color, disabled }`), `startHour`, `endHour`, `slotMinutes`, `locale`, `weekStartsOn`, `timeZone`, `now`, `dayMarker`, `selectable`, `labels`. Emits `navigate`, `event-click`, `select-slot`                                                                                                                                                                                                          |

## Composables

| Composable                                | Purpose                                                                                 | Key Return                                                            |
| ----------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `useTheme()`                              | Theme context (requires `GrundtoneThemeProvider` ancestor)                              | `isDark`, `mode`, `setMode`, `toggleMode`                             |
| `useField(options?)`                      | Reactive field validation for GTInput                                                   | `value`, `errorText`, `handlers`, `validate()`, `reset()`             |
| `useDateField(options?)`                  | Reactive date validation for GTDateInput                                                | `dateValue`, `errorText`, `handlers`, `validate()`, `reset()`         |
| `useFormValidation(fields)`               | Aggregate multiple useField/useDateField instances                                      | `isValid`, `validateAll()`, `resetAll()`                              |
| `useDawaAutocomplete(options?)`           | Danish address autocomplete (DAWA API)                                                  | `query`, `results`, `loading`, `search()`                             |
| `useToast()`                              | Show toasts in the `GTToastContainer`                                                   | `toast(message, options?)`, `.success`, `.error`, `.warning`, `.info` |
| `useDebouncedRef(source, ms)`             | Copy of a ref that follows it after a pause                                             | read-only `Ref`                                                       |
| `useDownload()`                           | Save a Blob as a file via `downloadBlob` (SSR no-op)                                    | `download(blob, filename)` → `boolean`                                |
| `useStore(storeOrFactory, { ssrValue? })` | Follow a `@grundtone/utils` store; a factory is owned (disposed, rebuilt on ref change) | read-only `ShallowRef`                                                |
| `useCommandPaletteShortcut(open, keys?)`  | Toggle `open` on ⌘K / Ctrl+K (document listener, mount only)                            | —                                                                     |

### Validation pattern

```vue
<script setup>
  import { GTInput, useField, useFormValidation, required, email } from '@grundtone/vue';

  const nameField = useField({ validators: [required(), minLength(2)] });
  const emailField = useField({ validators: [required(), email()], validateOn: 'blur' });
  const form = useFormValidation({ name: nameField, email: emailField });
</script>

<template>
  <form @submit.prevent="form.validateAll() && submit()">
    <GTInput
      v-model="nameField.value.value"
      :error-text="nameField.errorText.value"
      v-bind="nameField.handlers"
      label="Name"
      required
    />
    <GTInput
      v-model="emailField.value.value"
      :error-text="emailField.errorText.value"
      v-bind="emailField.handlers"
      label="Email"
      type="email"
      required
    />
  </form>
</template>
```

### Date validation pattern

```vue
<script setup>
  import { GTDateInput, useDateField, required, date, datePast } from '@grundtone/vue';

  const birthDate = useDateField({
    validators: [required(), date(), datePast()],
    validateOn: 'blur',
  });
</script>

<template>
  <GTDateInput
    v-model="birthDate.dateValue.value"
    :error-text="birthDate.errorText.value"
    v-bind="birthDate.handlers"
    label="Birth date"
    autocomplete="bday"
    required
  />
</template>
```

## Validators

All re-exported from `@grundtone/utils`. Return `{ isValid: boolean; message?: string }`.

| Validator                 | Args       | Validates                      |
| ------------------------- | ---------- | ------------------------------ |
| `required(msg?)`          | —          | Non-empty after trim           |
| `email(msg?)`             | —          | Valid email format             |
| `phone(msg?)`             | —          | Danish phone (8 digits)        |
| `cpr(msg?)`               | —          | Danish CPR number              |
| `cvr(msg?)`               | —          | Danish CVR number              |
| `date(msg?)`              | —          | Valid date (DD-MM-YYYY string) |
| `datePast(msg?)`          | —          | Date is before today           |
| `dateFuture(msg?)`        | —          | Date is after today            |
| `minLength(n, msg?)`      | min length | At least N characters          |
| `maxLength(n, msg?)`      | max length | At most N characters           |
| `pattern(regex, msg?)`    | RegExp     | Matches regex                  |
| `url(msg?)`               | —          | Valid HTTP(S) URL              |
| `composeValidators(...v)` | validators | Short-circuit composition      |

All (except `required`) pass on empty string — combine with `required()` to make mandatory.

## Key Patterns

- **Built-in texts**: English by default, and each one is a prop (some take a function).
- **Label + help text + error**: All form components support `label`, `helpText`, `errorText`. Error
  replaces help text. Placed between label and input (designsystem.dk guideline). `Input.vue` styles
  these lines for every field: `-input-hint` (GTSelect and GTAutocomplete: `-input-help`) and
  `-input-error`.
- **Text colours**: `text-tertiary` is for decoration only. `text-contrast.test.ts` measures the
  built CSS and lists the rules that may use it.
- **Sizes**: Most form components support `sm | md | lg`. Default is `md`.
- **CSS prefix**: Classes start with `gt-` (some components have none). The built CSS only has
  `gt-`, so another `prefix` in `defineGrundtoneConfig` leaves components without styles.
- **Auto-generated IDs**: Components auto-generate `id` for label/input association. Override with
  `id` prop.
- **Icon registry**: Provide icon registry via `app.provide(GT_ICON_REGISTRY_KEY, iconRegistry)` at
  app root.
- **Dialog defaults**: `app.provide(GT_DIALOG_DEFAULTS_KEY, { variant: 'window' })`, or
  `provideDialogDefaults()` in a parent's setup, sets the default `variant`, `transition`,
  `closePosition` and `titleAlign` of every GTModal and GTConfirmDialog. Props win. In Nuxt: the
  `dialogDefaults` module option.
