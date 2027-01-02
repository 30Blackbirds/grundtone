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

| Component                            | Description                                                           |
| ------------------------------------ | --------------------------------------------------------------------- |
| `GTAccordion` / `GTAccordionItem`    | Expandable sections with toggle-all                                   |
| `GTAddressInput`                     | Danish address search with suggestions                                |
| `GTAlert`                            | Info, success, warning, error alerts                                  |
| `GTAnchorLinks`                      | In-page navigation                                                    |
| `GTAppShell`                         | Sidebar, top bar and main region; a drawer when narrow                |
| `GTAutocomplete`                     | Typeahead search input                                                |
| `GTAvatar`                           | Photo or initials, circle or square, with fallback                    |
| `GTBackLink`                         | Link back to the previous page or step                                |
| `GTBackToTop`                        | Button that scrolls to the top of a long page                         |
| `GTBadge`                            | Status labels with dot/icon, also outlined                            |
| `GTBreadcrumb`                       | Navigation trail                                                      |
| `GTBulkActionBar`                    | Actions for the selected rows, fixed or in a pane                     |
| `GTButton`                           | Primary, secondary, outlined, negative, link                          |
| `GTCard`                             | Content container with media, nav, horizontal, window                 |
| `GTCarousel` / `GTCarouselSlide`     | Slides with controls, indicators and touch                            |
| `GTBarChart`                         | One series of bars, e.g. one per day, with a table for screen readers |
| `GTChartContainer` / `GTChartLegend` | Frame and legend for any chart library                                |
| `GTCheckbox` / `GTCheckboxGroup`     | One checkbox, or a group with a shared label                          |
| `GTCheckList`                        | Can / cannot list with check and cross                                |
| `GTCluster`                          | Wrapping row with a token gap, align and justify                      |
| `GTCodeBlock`                        | Code with an optional header and copy button                          |
| `GTCommandPalette`                   | Search-and-run dialog: combobox with grouped listbox                  |
| `GTContextMenu`                      | Menu on right click, long press or the menu key                       |
| `GTCookieMessage`                    | GDPR cookie consent                                                   |
| `GTCopyBox`                          | A value to copy and pass on: a new key, an invitation's link          |
| `GTCopyButton`                       | Button that copies a text and says how it went                        |
| `GTCountdown`                        | m:ss countdown with polite screen-reader updates                      |
| `GTDateInput`                        | Day/month/year date entry (3 separate fields)                         |
| `GTDatePicker`                       | Date field with a calendar                                            |
| `GTDetails`                          | Collapsible content (native `<details>`)                              |
| `GTDivider`                          | Horizontal rule with optional centred label                           |
| `GTDrawer`                           | Panel from the side, modal or beside the page                         |
| `GTDropZone`                         | Makes any region a drop target for files (an extra to a button)       |
| `GTEmptyState`                       | "Nothing here yet" with title, text, icon and action                  |
| `GTErrorPage`                        | Full error page from an HTTP status code                              |
| `GTFileUpload`                       | Drop zone and file list, optional per-file upload progress            |
| `GTFocusPoint`                       | Image with a focal point set by click or arrow keys                   |
| `GTFolderList`                       | Folders with "All", counts, actions and media drop targets            |
| `GTHero`                             | Opening section of a landing page                                     |
| `GTIcon`                             | SVG icon renderer                                                     |
| `GTIconButton`                       | Button with only an icon; its required label is the tooltip too       |
| `GTInput`                            | Text input with label, help, error, prefix/suffix                     |
| `GTItemPicker`                       | Choose one or several items, in order, by searching for them          |
| `GTKbd`                              | Keycap for a key combination, platform-aware (⌘ / Ctrl)               |
| `GTMediaGrid` / `GTMediaTile`        | Selectable, draggable grid of file tiles (listbox)                    |
| `GTMenuBar`                          | Desktop menu bar (menubar pattern): shortcuts, checks, hover          |
| `GTMeter`                            | Bar for a value against a maximum                                     |
| `GTModal`                            | Dialog; default or window variant, sizes, stacks on Escape            |
| `GTNavLink` / `GTNavList`            | Side-navigation item with current page, dot, sub-items                |
| `GTOtpInput`                         | One box per digit of a one-time code                                  |
| `GTSplitButton`                      | Main action joined to a menu with others like it                      |
| `GTOverflowMenu`                     | Action menu; groups, icons, hints, checks, slots, v-model:open        |
| `GTPageHeader`                       | Page title and actions that wrap on narrow screens                    |
| `GTPagination`                       | Range text, previous / next and optional page numbers                 |
| `GTPopover`                          | Button that opens a panel with free content                           |
| `GTPasswordInput`                    | Password field that can show its text                                 |
| `GTRadioGroup`                       | Choose one of several options                                         |
| `GTRichText`                         | Rich-text editor with a limited set of formats                        |
| `GTSearchField`                      | Search input and button, sm/md/lg, optional debounce                  |
| `GTSelect`                           | Dropdown select with option groups                                    |
| `GTSkeleton`                         | Placeholder for text, a box or an avatar while it loads               |
| `GTSkipLink`                         | Jump to the main content with the keyboard                            |
| `GTSlider`                           | Choose a number or a range by dragging                                |
| `GTSortableList`                     | Reorder rows by grip drag, move buttons or Alt+Arrow; v-model         |
| `GTSpinner`                          | Loading indicator with optional text                                  |
| `GTSplitPane`                        | Two panes, draggable divider, collapse, remembered size               |
| `GTStack`                            | Column with a token gap between children                              |
| `GTStatusLamp`                       | Status dot with label: ok, warning, error, idle, busy                 |
| `GTStepper`                          | Steps of a flow, with the current one marked                          |
| `GTSummaryList` / `GTSummaryItem`    | Labels and values, with optional actions                              |
| `GTTable`                            | Sortable, selectable data table; loading, empty, editable cells       |
| `GTTabs` / `GTTabPanel`              | Tabbed content (underline, segment, pill)                             |
| `GTTag`                              | Removable or selectable keyword or filter                             |
| `GTTagInput`                         | A list of short values that are typed or pasted, each checked         |
| `GTTextarea`                         | Multi-line text with an optional counter and suggestions              |
| `GTToastContainer` / `GTToast`       | Short messages, shown with `useToast`                                 |
| `GTToggle`                           | On/off switch                                                         |
| `GTToggleGroup`                      | Segmented control: one option, or any number                          |
| `GTTooltip`                          | Short text on hover and focus                                         |
| `GTTreeView`                         | File / outline tree (tree pattern), markers, row actions              |
| `GTWeekCalendar`                     | Day, week and month calendar with time zones and slot picking         |

### Composables

| Composable                  | Description                                        |
| --------------------------- | -------------------------------------------------- |
| `useTheme`                  | Access theme context (dark mode, toggle)           |
| `useField`                  | Reactive field state with validation               |
| `useDateField`              | Date field state with validation (for GTDateInput) |
| `useFormValidation`         | Form-level validation aggregator                   |
| `useDawaAutocomplete`       | Danish address autocomplete                        |
| `useFileDrop`               | Take files that are dropped on an area             |
| `useToast`                  | Show short messages in `GTToastContainer`          |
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
