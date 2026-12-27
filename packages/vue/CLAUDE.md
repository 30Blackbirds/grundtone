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

## Components

### Atoms

| Component        | v-model                | Key Props                                                                                                                                                                                                                         |
| ---------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GTAutocomplete` | `string`               | `suggestions`, `size`, `label`, `helpText`, `errorText`, `loading`, `minChars`, `noResultsText`, `loadingText`                                                                                                                    |
| `GTAvatar`       | —                      | `name`, `initials`, `src`, `alt`, `size` (xs/sm/md/lg/xl), `shape` (circle/square), `decorative`. Falls back to initials if the photo fails                                                                                       |
| `GTBadge`        | —                      | `variant` (info/success/warning/error/neutral), `size` (sm/md), `dot`, `icon`                                                                                                                                                     |
| `GTButton`       | —                      | `variant` (primary/secondary/outlined/negative/unstyled/link), `size` (sm/md/lg), `rounded`, `loading`, `block`, `as` (tag or component)                                                                                          |
| `GTCheckList`    | —                      | `items` (`{ text, ok }[]`, required), `okLabel` (default `'Can'`), `notOkLabel` (default `'Cannot'`), `size` (sm/md)                                                                                                              |
| `GTCountdown`    | —                      | `seconds` or `until`, `paused`, `announceInterval`, `announceAt`. Emits `done`, `tick`. Slots: default `{ time, remaining }`, `done`                                                                                              |
| `GTCluster`      | —                      | `gap` (none/xs/sm/md/lg/xl/2xl/3xl), `align` (start/center/end/baseline/stretch), `justify` (start/center/end/between), `as`                                                                                                      |
| `GTDateInput`    | `{ day, month, year }` | `size`, `label`, `helpText`, `errorText`, `required`, `disabled`, `dayLabel`, `monthLabel`, `yearLabel`, `autocomplete`                                                                                                           |
| `GTDetails`      | —                      | `summary` (required), `variant` (default/subtle/card), `open`                                                                                                                                                                     |
| `GTDivider`      | —                      | `label` (or default slot), `spacing` (none/xs/sm/md/lg/xl/2xl/3xl)                                                                                                                                                                |
| `GTDropZone`     | —                      | `accept`, `disabled`, `as`. Emits `files`, `rejected` (File[]). Slot `{ dragging }`. Logic in `useFileDrop`                                                                                                                       |
| `GTFileUpload`   | —                      | `label`, `accept`, `maxSize`, `multiple`, `uploads` (`{ id, name, progress, error, retryable }[]`), `dropText`, `browseText`, `maxSizeLabel`, `acceptLabel`, …, `locale`. Slot `drop-text`. Emits `change`, `error`, `retry` (id) |
| `GTFocusPoint`   | `{ x, y } \| null`     | `src`, `alt`, `label`, `hint`, `disabled`, `valueText`. Helpers `focusToObjectPosition`, `pointFromEvent`                                                                                                                         |
| `GTIcon`         | —                      | `name`, `size` (xs/sm/md/lg/xl/2xl), `label`, `color`                                                                                                                                                                             |
| `GTIconButton`   | —                      | `icon`, `label` (both required; `label` is the accessible name and the tooltip), `variant` (as GTButton, no link), `size`, `disabled`, `loading`, `tooltipPosition`. Emits `click`. Exposes `focus()`                             |
| `GTInput`        | `string`               | `type`, `size`, `label`, `helpText`, `errorText`, `required`, `disabled`, `readonly`, `prefix`, `suffix`, `width`, `charWidth`, `autocomplete`, `inputmode`                                                                       |
| `GTKbd`          | —                      | `keys` (`'mod+k'` or array), `label`, `keyNames`, `platform` (auto/apple/other; auto = non-Apple on SSR, detected after mount), `size`                                                                                            |
| `GTSelect`       | `string`               | `options` (required), `size`, `label` or `ariaLabel`, `helpText`, `errorText`, `placeholder`                                                                                                                                      |
| `GTSkipLink`     | —                      | `href` (default `'#main'`). Slot: link text. Hidden until keyboard focus.                                                                                                                                                         |
| `GTStack`        | —                      | `gap` (none/xs/sm/md/lg/xl/2xl/3xl), `as`                                                                                                                                                                                         |
| `GTStatusLamp`   | —                      | `state` (ok/warning/error/idle/busy/scheduled), `label` (or default slot), `labelHidden`, `stateLabel`, `pulse` (busy only), `size` (sm/md)                                                                                       |
| `GTCopyButton`   | —                      | `value`, `copyText`, `copiedText`, `failedText`, `variant`, `size` (as GTButton). Emits `copied`, `failed`. Exposes `focus()`                                                                                                     |
| `GTTag`          | `selected`             | `label` (required), `value`, `icon`, `selected` (given = toggle button with `aria-pressed`), `dismissible`, `removeLabel`, `size` (sm/md), `shape` (pill/square). Emits `click`, `dismiss`                                        |
| `GTTextarea`     | `string`               | `label`, `helpText`, `errorText`, `rows`, `maxChars`, `counterText(remaining, max)`, `overLimitText(over, max)`                                                                                                                   |
| `GTToggle`       | `boolean`              | `label`, `size`, `disabled`                                                                                                                                                                                                       |

### Molecules

| Component                         | v-model                | Key Props                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GTAccordion` + `GTAccordionItem` | —                      | `variant` (default/bordered/card), `transition`, `showToggleAll`; item: `heading` (required), `open`                                                                                                                                                                                                                                                                                            |
| `GTAddressInput`                  | `string`               | `type` (adresse/vejnavn/postnummer), `size`, `label`, `helpText`, `errorText`, `noResultsText`                                                                                                                                                                                                                                                                                                  |
| `GTAlert`                         | —                      | `variant` (info/success/warning/error, required), `heading`, `icon`, `dismissible`                                                                                                                                                                                                                                                                                                              |
| `GTAnchorLinks`                   | —                      | `items` (required), `heading`, `activeHighlight`                                                                                                                                                                                                                                                                                                                                                |
| `GTBreadcrumb`                    | —                      | `items` (`{ label, href, to, value }[]`, required; `value` makes a button), `separator`. Emits `select(item, index)`                                                                                                                                                                                                                                                                            |
| `GTCard`                          | —                      | `title` (required), `variant` (raised/bordered/flat/window), `nav`, `href`, `horizontal`, `image`, slot `titlebar`                                                                                                                                                                                                                                                                              |
| `GTCommandPalette`                | `open`, `query`        | `groups` (`{ label, items: { id, title, detail, icon, disabled }[] }[]`), `filter`, `loading`, `error`, `searchIcon`, `keyNames`, look as GTModal. Emits `select`. Slots `item-trailing`, `footer`. `useCommandPaletteShortcut(open, keys?)`                                                                                                                                                    |
| `GTConfirmDialog`                 | `open`                 | `title`, `message`, `confirmLabel`, `cancelLabel`, `destructive`, `confirmDisabled`, `loading`; `variant`, `transition`, `closePosition`, `closeIcon`, `titleAlign`, `initialFocus` as GTModal. Emits `confirm`, `cancel`                                                                                                                                                                       |
| `GTCookieMessage`                 | —                      | `heading`, `acceptLabel`, `rejectLabel`, `settingsLabel`, `persistent`                                                                                                                                                                                                                                                                                                                          |
| `GTCopyBox`                       | —                      | `value`, `heading`, `hint`, `copyText`, `copiedText`, `failedText`, `failedHint`, `variant` (as GTButton). Emits `copied`, `failed`. Exposes `focus()`                                                                                                                                                                                                                                          |
| `GTEmptyState`                    | —                      | `title` (required), `text`, `icon`, `headingLevel` (2–6), `live` (opt-in `role="status"`). Default slot: actions                                                                                                                                                                                                                                                                                |
| `GTFolderList`                    | —                      | `items` (`{ id, name, count }[]`), `current` (null = All), `allLabel`, `allCount`. Emits `select`, `drop`. Slot `actions`                                                                                                                                                                                                                                                                       |
| `GTMediaGrid` + `GTMediaTile`     | `selected`             | `items` (`{ id, name, src, focus, objectPosition, … }`), `multiple`, `clickMode` and `enterMode` (only/toggle), `columns`, `loading`, `skeletonCount`, `draggable`, `label`. Emits `dragstart`. Slots `icon`, `badge`                                                                                                                                                                           |
| `GTNavLink` + `GTNavList`         | `expanded`             | `label`, `href`, `to` + `as`, `icon`, `current`, `currentType`, `dot`, `dotLabel`, `children`, `toggleLabel`. Slots `children`, `actions`                                                                                                                                                                                                                                                       |
| `GTMenuBar`                       | —                      | `menus` (`{ label, value, items }[]`; item: `label`, `shortcut`, `shortcutLabel`, `checked`, `disabled`, `danger`, `icon`, `href`, `onSelect`, or `{ separator: true }`), `ariaLabel`. Emits `select` (item, menu). Slots `start`, `label`, `end`                                                                                                                                               |
| `GTModal`                         | `open`                 | `title`, `variant` (default/window), `closePosition`, `closeIcon` (cross/box), `titleAlign`, `size` (sm/md/lg/full), `transition`, `persistent`, `initialFocus`. Slots `titlebar`, `footer`. Escape stops at the topmost                                                                                                                                                                        |
| `GTOverflowMenu`                  | `open` (optional)      | `items` (`label`, `value`, `href`, `target`, `rel`, `danger`, `disabled`, `active`, `description`, `avatar`, `current`, `dot`, `icon`, `hint`, `hintLabel`, `checked`), `groups`, `label`, `align`, `dotLabel`, `triggerDot`. Slots `trigger`, `footer`                                                                                                                                         |
| `GTPageHeader`                    | —                      | `title`, `description`, `level` (1-6, default 1); no heading without a title or `title` slot. Slots `default` (actions), `title`, `description`. Actions wrap below the title on narrow screens                                                                                                                                                                                                 |
| `GTPagination`                    | `page`                 | `page` (1-based), `pageSize`, `total`, `showPages`, `siblings`, `ariaLabel`, `ofLabel`, `previousLabel`, `nextLabel`, `pageAriaLabel` (`{page}`). English defaults (`1–25 of 240`). Emits `update:page`. Slot `default` `{ from, to, total }`                                                                                                                                                   |
| `GTSearchField`                   | `string`               | `size` (sm/md/lg), `debounce` (ms), `suggestions` (makes the input a `combobox`; without it a plain search input), `label`, `buttonLabel`. Emits `submit`                                                                                                                                                                                                                                       |
| `GTSplitPane`                     | `size`, `collapsed`    | `orientation` (horizontal = side by side/vertical), `unit` (%/px), `defaultSize`, `min`, `max`, `endMin`, `endMax`, `step`, `collapsible`, `persistKey`, `stackBelow`, `label`. Slots `start`, `end`                                                                                                                                                                                            |
| `GTTagInput`                      | `string[]`             | `validate(value)` (error text or nothing), `max`, `v-model:text` (typed or refused, not a value yet: do not save while it is not empty), `separator`, `suggestions`, `label`, `helpText`, `errorText`, `size`, `shape` (as GTTag), `name`, `removeLabel`, `addedText`, `removedText`, `duplicateText`, `maxText`. Enter, comma, paste and leaving the field add; wrong values stay in the field |
| `GTSortableList`                  | `T[]`                  | `items`, `itemKey` (default `id`), `itemText`, `disabled`, `hideDisabled`, `selected`, `hideMoves`, `arrowKeys`, `ariaLabel`, `moveUpLabel`, `moveDownLabel`, `handleLabel`, `announce` (English defaults). Emits `reorder` (`{ from, to, item, items }`). Slots `item`, `actions`. Exposes `move(from, to)`                                                                                    |
| `GTTable`                         | `number[]`             | `columns` (`editable`, `labelHidden`), `rows`, `loading`, `skeletonRows`, `emptyText`, `selectable`, `sortBy`, `reorderable` (`v-model:rows`, `rowKey`, `hideMoves`, `arrowKeys`; exposes `move(from, to)`). Emits `edit` (`fail(message)`), `reorder`. Slots `cell-{key}`, `edit-{key}`, `empty`                                                                                               |
| `GTTabs` + `GTTabPanel`           | `string`               | `tabs` (required), `variant` (underline/segment/pill), `orientation`, `beforeChange` (return `false` to stay); slots `trailing`, `after-list`; panel: `id` (required)                                                                                                                                                                                                                           |
| `GTWeekCalendar`                  | `date`, `view`         | `events` (`{ id, start, end, title, subtitle, tag, state, color, disabled }`), `startHour`, `endHour`, `slotMinutes`, `locale`, `weekStartsOn`, `timeZone`, `now`, `dayMarker`, `selectable`, `labels`. Emits `navigate`, `event-click`, `select-slot`                                                                                                                                          |
| `GTTreeView`                      | `expanded`, `selected` | `items` (`{ id, label, icon, children, badge, modified, favourite }[]`), `toggleOn` (`row`, or `chevron` to choose without folding), `label`, `modifiedLabel`, `favouriteLabel`, `favouriteIcon`, `actionsLabel`. Emits `select`, `toggle`. Slots `actions`, `marker`                                                                                                                           |

## Composables

| Composable                                | Purpose                                                                                 | Key Return                                                    |
| ----------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `useTheme()`                              | Theme context (requires `GrundtoneThemeProvider` ancestor)                              | `isDark`, `mode`, `setMode`, `toggleMode`                     |
| `useField(options?)`                      | Reactive field validation for GTInput                                                   | `value`, `errorText`, `handlers`, `validate()`, `reset()`     |
| `useDateField(options?)`                  | Reactive date validation for GTDateInput                                                | `dateValue`, `errorText`, `handlers`, `validate()`, `reset()` |
| `useFormValidation(fields)`               | Aggregate multiple useField/useDateField instances                                      | `isValid`, `validateAll()`, `resetAll()`                      |
| `useDawaAutocomplete(options?)`           | Danish address autocomplete (DAWA API)                                                  | `query`, `results`, `loading`, `search()`                     |
| `useDebouncedRef(source, ms)`             | Copy of a ref that follows it after a pause                                             | read-only `Ref`                                               |
| `useDownload()`                           | Save a Blob as a file via `downloadBlob` (SSR no-op)                                    | `download(blob, filename)` → `boolean`                        |
| `useStore(storeOrFactory, { ssrValue? })` | Follow a `@grundtone/utils` store; a factory is owned (disposed, rebuilt on ref change) | read-only `ShallowRef`                                        |
| `useCommandPaletteShortcut(open, keys?)`  | Toggle `open` on ⌘K / Ctrl+K (document listener, mount only)                            | —                                                             |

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
- **CSS prefix**: All generated classes use `gt-` prefix (configurable via `defineGrundtoneConfig`).
- **Auto-generated IDs**: Components auto-generate `id` for label/input association. Override with
  `id` prop.
- **Icon registry**: Provide icon registry via `app.provide(GT_ICON_REGISTRY_KEY, iconRegistry)` at
  app root.
- **Dialog defaults**: `app.provide(GT_DIALOG_DEFAULTS_KEY, { variant: 'window' })`, or
  `provideDialogDefaults()` in a parent's setup, sets the default `variant`, `transition`,
  `closePosition` and `titleAlign` of every GTModal and GTConfirmDialog. Props win. In Nuxt: the
  `dialogDefaults` module option.
