# @grundtone/vue

Vue 3 component library for the [Grundtone](https://grundtone.dev) design system.

## Installation

```bash
npm install @grundtone/vue @grundtone/design-system
```

## Usage

```vue
<script setup>
  import { GTButton, GTIcon, GrundtoneThemeProvider } from '@grundtone/vue';
</script>

<template>
  <GrundtoneThemeProvider>
    <GTButton variant="primary" size="md">
      <GTIcon name="check" />
      Confirm
    </GTButton>
  </GrundtoneThemeProvider>
</template>
```

## Texts and languages

Built-in texts are English by default; pass your own through props, and set `locale` for dates, file
sizes and sorting. See the "Texts and languages" guide in the documentation.

## Components

| Component                         | Description                                                     |
| --------------------------------- | --------------------------------------------------------------- |
| `GTAccordion` / `GTAccordionItem` | Expandable sections with toggle-all                             |
| `GTAlert`                         | Info, success, warning, error alerts                            |
| `GTAnchorLinks`                   | In-page navigation                                              |
| `GTAutocomplete`                  | Typeahead search input                                          |
| `GTAvatar`                        | Photo or initials, circle or square, with fallback              |
| `GTBadge`                         | Status labels with dot/icon                                     |
| `GTBreadcrumb`                    | Navigation trail                                                |
| `GTButton`                        | Primary, secondary, outlined, negative, link                    |
| `GTCard`                          | Content container with media, nav, horizontal, window           |
| `GTCheckList`                     | Can / cannot list with check and cross                          |
| `GTCluster`                       | Wrapping row with a token gap, align and justify                |
| `GTCommandPalette`                | Search-and-run dialog: combobox with grouped listbox            |
| `GTCookieMessage`                 | GDPR cookie consent                                             |
| `GTTagInput`                      | A list of short values that are typed or pasted, each checked   |
| `GTCopyBox`                       | A value to copy and pass on: a new key, an invitation's link    |
| `GTCopyButton`                    | Button that copies a text and says how it went                  |
| `GTCountdown`                     | m:ss countdown with polite screen-reader updates                |
| `GTDateInput`                     | Day/month/year date entry (3 separate fields)                   |
| `GTDetails`                       | Collapsible content (native `<details>`)                        |
| `GTDivider`                       | Horizontal rule with optional centred label                     |
| `GTDropZone`                      | Makes any region a drop target for files (an extra to a button) |
| `GTEmptyState`                    | "Nothing here yet" with title, text, icon and action            |
| `GTFileUpload`                    | Drop zone and file list, optional per-file upload progress      |
| `GTFocusPoint`                    | Image with a focal point set by click or arrow keys             |
| `GTFolderList`                    | Folders with "All", counts, actions and media drop targets      |
| `GTIcon`                          | SVG icon renderer                                               |
| `GTIconButton`                    | Button with only an icon; its required label is the tooltip too |
| `GTInput`                         | Text input with label, help, error, prefix/suffix               |
| `GTMediaGrid` / `GTMediaTile`     | Selectable, draggable grid of file tiles (listbox)              |
| `GTKbd`                           | Keycap for a key combination, platform-aware (⌘ / Ctrl)         |
| `GTMenuBar`                       | Desktop menu bar (menubar pattern): shortcuts, checks, hover    |
| `GTModal`                         | Dialog; default or window variant, sizes, stacks on Escape      |
| `GTPageHeader`                    | Page title and actions that wrap on narrow screens              |
| `GTPagination`                    | Range text, previous / next and optional page numbers           |
| `GTNavLink` / `GTNavList`         | Side-navigation item with current page, dot, sub-items          |
| `GTOverflowMenu`                  | Action menu; groups, icons, hints, checks, slots, v-model:open  |
| `GTSearchField`                   | Search input and button, sm/md/lg, optional debounce            |
| `GTSplitPane`                     | Two panes, draggable divider, collapse, remembered size         |
| `GTSelect`                        | Dropdown select with option groups                              |
| `GTSortableList`                  | Reorder rows by grip drag, move buttons or Alt+Arrow; v-model   |
| `GTTable`                         | Sortable, selectable data table; loading, empty, editable cells |
| `GTTabs` / `GTTabPanel`           | Tabbed content (underline, segment, pill)                       |
| `GTTreeView`                      | File / outline tree (tree pattern), markers, row actions        |
| `GTStack`                         | Column with a token gap between children                        |
| `GTStatusLamp`                    | Status dot with label: ok, warning, error, idle, busy           |
| `GTToggle`                        | On/off switch                                                   |
| `GTWeekCalendar`                  | Day, week and month calendar with time zones and slot picking   |

### Composables

| Composable                  | Description                                        |
| --------------------------- | -------------------------------------------------- |
| `useTheme`                  | Access theme context (dark mode, toggle)           |
| `useField`                  | Reactive field state with validation               |
| `useDateField`              | Date field state with validation (for GTDateInput) |
| `useFormValidation`         | Form-level validation aggregator                   |
| `useDawaAutocomplete`       | Danish address autocomplete                        |
| `useDebouncedRef`           | Copy of a ref that follows it after a pause        |
| `useDownload`               | Save a Blob as a file (SSR-safe no-op)             |
| `useStore`                  | Follow a store from `@grundtone/utils` as a ref    |
| `useCommandPaletteShortcut` | Toggle a palette on ⌘K / Ctrl+K                    |

`provideDialogDefaults` (or `app.provide(GT_DIALOG_DEFAULTS_KEY, …)`) sets the default `variant`,
`transition`, `closePosition`, `closeIcon`, `titleAlign` and `closeLabel` of every `GTModal`,
`GTConfirmDialog` and `GTCommandPalette`.

### Validators

All re-exported from `@grundtone/utils`:

`required`, `email`, `phone`, `cpr`, `cvr`, `date`, `datePast`, `dateFuture`, `minLength`,
`maxLength`, `pattern`, `url`, `composeValidators`

## Nuxt

For Nuxt 3 projects, use [`@grundtone/nuxt`](https://www.npmjs.com/package/@grundtone/nuxt) instead
for automatic component and composable auto-imports.

## Documentation

See [grundtone.dev](https://grundtone.dev) for full component API, examples, and design guidelines.

## License

MIT
