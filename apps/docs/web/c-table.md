# Table

Tables present data in a systematic grid of columns and rows. Use tables for structured data that users need to scan, compare, or sort — never for layout.

## When to use

- Displaying tabular data (numbers, statuses, names, dates)
- Comparing data across rows
- Enabling sorting or selection of records

## When not to use

- Page layout — use CSS Grid or Flexbox
- Key-value pairs with few fields — use a [Structured List](#structured-list) or description list
- Navigation or action lists — use [Card](/web/c-card) or list elements

---

## Default

<CodePreview name="c-table-default" />

## Borderless

Removes all row borders for a cleaner look in dense interfaces.

<CodePreview name="c-table-borderless" />

## Zebra (striped)

Alternating row backgrounds for better readability in long tables.

<CodePreview name="c-table-zebra" />

## Compact

Reduced padding for data-dense views like dashboards.

<CodePreview name="c-table-compact" />

## Sortable

Add `data-sortable` for vanilla JS behavior. Use `aria-sort` on the active `<th>` and `.table__sort` buttons.

<CodePreview name="c-table-sortable" />

## Selectable

Add `data-selectable` for vanilla JS behavior. Use checkboxes with `.table__select` cells.

<CodePreview name="c-table-selectable" />

## Responsive

Wrap in `.table-wrapper--responsive` to stack rows as cards on small screens. Add `data-label` to each `<td>`.

<CodePreview name="c-table-responsive" />

## Loading

Placeholder rows with the same columns: `.table__row--skeleton` rows (with `aria-hidden="true"`)
holding `.table__skeleton` bars, and `aria-busy="true"` on the table. The pulse stops for reduced
motion.

<CodePreview name="c-table-loading" />

## Empty

One row across all columns with `.table__empty`; it can hold an `.empty-state`.

<CodePreview name="c-table-empty" />

## Key-value pairs?

For key-value displays (profiles, summaries, review pages), use [Summary List](/web/c-summary-list) instead of a table. Summary List uses `<dl>` semantics and supports actions and a card variant.

---

## CSS classes

| Class | Description |
|-------|-------------|
| `.table` | Base table class |
| `.table--borderless` | Removes row borders |
| `.table--zebra` | Alternating row backgrounds |
| `.table--compact` | Reduced padding |
| `.table--extra-compact` | Minimal padding |
| `.table__num` | Right-aligned numeric cell (th/td) |
| `.table__sort` | Sortable column header button |
| `.table__sort--active` | Active sort column |
| `.table__sort-icon` | Sort direction indicator |
| `.table__select` | Checkbox column cell |
| `.table__row--selected` | Selected row highlight |
| `.table__order` | Cell with the grip and move buttons of a row (`.sortable-list__handle`, `__up`, `__down`) |
| `.table__row--dragging` | The row being dragged |
| `.table--reordering` | On the table while a row is dragged |
| `.table__footer` | Table footer with count/actions |
| `.table__row--skeleton` | Placeholder row while loading |
| `.table__skeleton` | Placeholder bar in a cell |
| `.table__row--empty` / `.table__empty` | Full-width empty row and cell |
| `.table__cell--editable` | Cell that can be edited in place |
| `.table__editor` | Text input of an open cell |
| `.table__cell--invalid` / `.table__edit-error` | Rejected edit and its message |
| `.table__count` | Tabular-nums count display |
| `.table-wrapper` | Overflow container |
| `.table-wrapper--responsive` | Enables stacked mobile layout |
| `.table-wrapper--fit-labels` | With `--responsive`: labels as wide as the longest of them. Every value needs a `<div class="table__value">` around it |
| `.table__cell--label-hidden` | In a stacked row, the `data-label` is read out but not shown |

| CSS variable | Default | Description |
|--------------|---------|-------------|
| `--gt-table-label-width` | `35%` | Width of the labels in stacked rows. Set it on the wrapper or above it. No effect with `.table-wrapper--fit-labels` |

---

## Accessibility

- Always provide a `<caption>` — use `.sr-only` if not visually needed
- Use `<th scope="col">` for column headers, `<th scope="row">` for row headers
- Use `aria-sort="ascending"` or `aria-sort="descending"` on the active sorted column
- Sortable headers use `<button>` elements inside `<th>` for keyboard access
- Selection checkboxes have descriptive `aria-label` attributes
- In responsive mode, `data-label` on `<td>` provides context when headers are hidden

---

## References

- [DKFDS Table](https://designsystem.dk/komponenter/tables/)
- [GOV.UK Table](https://design-system.service.gov.uk/components/table/)
- [shadcn/ui Table](https://ui.shadcn.com/docs/components/table)
- Rost, A. (2019). *Accessible Data Tables.* Smashing Magazine.
- Rutter, R. (2017). *Web Typography.* A Book Apart.
