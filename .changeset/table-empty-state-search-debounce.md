---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

Empty states, table loading and in-place editing, and a smaller, debounced search field:

- `GTEmptyState`: "nothing here yet" with `title`, `text`, a decorative `icon`, `headingLevel` and a
  default slot for an action. `live` opts in to `role="status"` for states that appear after a
  filter or a search.
- `GTTable` `loading` (+ `skeletonRows`, default 5, and `loadingLabel`, default `Indlæser…`):
  placeholder rows with the same columns, headers kept, `aria-busy` on the table and a polite
  announcement.
- `GTTable` `emptyText` and `#empty` slot: one row across all columns when `rows` is empty. Tables
  without either render as before.
- `GTTable` editable cells: `editable: true` on a column opens a text input (or the `#edit-{key}`
  slot) on click, Enter or F2. Enter saves and emits `edit` with
  `{ row, rowIndex, column, value, previousValue, fail }`; `fail(message)` reopens the cell with an
  accessible error. Escape cancels; focus returns to the cell. New labels `editHint` and `editLabel`
  (Danish defaults).
- `GTSearchField` `size="sm"` and `debounce` (ms, default 0): `update:modelValue` waits for a pause
  in typing; submitting and clearing emit at once.
- `useDebouncedRef(source, ms)`: a copy of a ref that follows it after a pause, built on `debounce`
  from `@grundtone/utils`.
- Design system: plain CSS for `.empty-state`, table placeholder, empty and editing classes, and
  `.search-field--sm`, all on existing tokens.
- Nuxt: `GTEmptyState` and `useDebouncedRef` are auto-imported.
- MCP: republished so the catalog includes the new component and props.
