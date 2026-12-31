# Table

Data table component with sorting, selection, responsive stacking, loading and empty states,
in-place cell editing, and rows people can put in order.

## Demo

<TableDemo />

---

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTTable locale="da" select-all-label="Vælg alle rækker" :select-row-label="row => `Vælg række ${row}`" loading-label="Indlæser…" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `TableColumn[]` | — | Column definitions (required) |
| `rows` | `Record<string, unknown>[]` | — | Row data (required) |
| `variant` | `'default' \| 'borderless' \| 'zebra'` | `'default'` | Visual variant |
| `density` | `'normal' \| 'compact' \| 'extra-compact'` | `'normal'` | Row density |
| `responsive` | `boolean` | `false` | Stack rows on mobile. The labels take 35 % of a stacked row; see [label width](#label-width). A value too long for its line wraps, also in the middle of a word |
| `stackBelow` | `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'sm'` | With `responsive`, stack rows below this breakpoint instead of `sm` (40rem). No effect without `responsive` |
| `fitLabels` | `boolean` | `false` | With `responsive`, the labels of stacked rows are [as wide as the longest of them](#label-width) |
| `selectable` | `boolean` | `false` | Show checkbox column |
| `modelValue` | `number[]` | `[]` | Selected row indices (v-model) |
| `reorderable` | `boolean` | `false` | [Rows can be moved](#reorderable). Sorting by column is off |
| `rowKey` | `string` | `'id'` | Field with each row's unique id, needed by `reorderable` |
| `rowText` | `(row) => string` | first column | Name of a row for screen readers |
| `hideMoves` | `boolean` | `false` | Leave out the Move up and Move down buttons |
| `arrowKeys` | `boolean` | `false` | Up and Down move the row from its grip without Alt too |
| `orderLabel` | `string` | `'Order'` | Header of the grip column, for screen readers |
| `handleLabel` | `string` | `'Drag to reorder'` | Accessible name of each grip |
| `moveUpLabel` | `string` | `'Move up'` | Accessible name of each Move up button |
| `moveDownLabel` | `string` | `'Move down'` | Accessible name of each Move down button |
| `announceMove` | `(c: SortableAnnounceContext) => string` | `'{text}, moved to position {position} of {total}'` | What is read out after a move |
| `caption` | `string` | — | Table caption for accessibility |
| `captionVisible` | `boolean` | `false` | Show caption visually |
| `sortBy` | `string` | — | Controlled sort column (v-model:sortBy) |
| `sortDirection` | `'asc' \| 'desc'` | — | Controlled sort direction (v-model:sortDirection) |
| `striped` | `boolean` | `false` | Shorthand for `variant="zebra"` |
| `loading` | `boolean` | `false` | Placeholder rows instead of `rows`, `aria-busy` on the table |
| `skeletonRows` | `number` | `5` | Number of placeholder rows while loading |
| `locale` | `string` | `'en'` | Locale that text columns are sorted by |
| `loadingLabel` | `string` | `'Loading…'` | Announced politely when loading starts |
| `emptyText` | `string` | — | Text in one full-width row when `rows` is empty |
| `editHint` | `string` | `'Press Enter to edit'` | Screen-reader hint on editable cells |
| `editLabel` | `(column: string, row: number) => string` | `` `Edit ${column}, row ${row}` `` | Accessible name of the cell editor |
| `selectAllLabel` | `string` | `'Select all rows'` | Accessible name of the select-all checkbox |
| `selectRowLabel` | `(row: number) => string` | `` `Select row ${row}` `` | Accessible name of a row checkbox |

### TableColumn

| Property | Type | Description |
|----------|------|-------------|
| `key` | `string` | Data property key |
| `label` | `string` | Column header text |
| `labelHidden` | `boolean` | Keep the header for screen readers only, also in stacked rows |
| `numeric` | `boolean` | Right-align and use tabular-nums |
| `sortable` | `boolean` | Enable sorting on this column |
| `width` | `string` | Fixed CSS width |
| `editable` | `boolean` | Cells can be edited in place |

---

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `number[]` | Selected row indices changed |
| `update:sortBy` | `string` | Sort column changed |
| `update:sortDirection` | `'asc' \| 'desc'` | Sort direction changed |
| `update:rows` | `Record<string, unknown>[]` | The rows in their new order, after every move |
| `reorder` | `{ from, to, item, items }` | What moved: indexes before and after, the row and all rows |
| `edit` | `TableEditEvent` | An editable cell was saved with a new value |

### TableEditEvent

| Property | Type | Description |
|----------|------|-------------|
| `row` | `Record<string, unknown>` | The row object from `rows` |
| `rowIndex` | `number` | Index in `rows` (not the sorted position) |
| `column` | `TableColumn` | The edited column |
| `value` | `unknown` | New value (a string from the default text input) |
| `previousValue` | `unknown` | Value before the edit |
| `fail` | `(message: string) => void` | Reject the edit; the cell reopens with the value and the message |

---

## Exposed

| Method | Description |
| ------ | ----------- |
| `move(from, to)` | With `reorderable`: [moves a row](#reorderable) from one index to another, as its own controls do |

---

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `#cell-{key}` | `{ row, value }` | Custom cell content for a column |
| `#edit-{key}` | `TableEditSlotProps` | Custom editor for an editable column |
| `#empty` | — | Content of the full-width row when `rows` is empty |
| `#footer` | — | Under the rows, inside the frame of the table |

### Example: Custom cell with Badge

```vue
<GTTable :columns="columns" :rows="rows">
  <template #cell-status="{ value }">
    <GTBadge :variant="value === 'active' ? 'success' : 'neutral'" size="sm" dot>
      {{ value }}
    </GTBadge>
  </template>
</GTTable>
```

---

## Usage

### Basic

```vue
<script setup>
import { GTTable } from '@grundtone/vue';

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'role', label: 'Role' },
  { key: 'salary', label: 'Salary', numeric: true, sortable: true },
];

const rows = [
  { name: 'Jesper', role: 'Designer', salary: 42000 },
  { name: 'Nikolaj', role: 'Developer', salary: 48000 },
];
</script>

<template>
  <GTTable :columns="columns" :rows="rows" caption="Team members" />
</template>
```

### Selectable with v-model

```vue
<script setup>
import { ref } from 'vue';
import { GTTable } from '@grundtone/vue';

const selected = ref<number[]>([]);
</script>

<template>
  <GTTable
    v-model="selected"
    :columns="columns"
    :rows="rows"
    selectable
  />
  <p>{{ selected.length }} selected</p>
</template>
```

### Loading

```vue
<GTTable :columns="columns" :rows="rows" :loading="pending" :skeleton-rows="8" />
```

While `loading`, the body shows placeholder rows with the same columns (hidden from screen
readers), the headers stay, the table gets `aria-busy="true"` and `loadingLabel` is announced
through a polite status region. The select-all checkbox is disabled.

### Empty

```vue
<GTTable :columns="columns" :rows="[]" empty-text="Ingen medlemmer endnu" />

<GTTable :columns="columns" :rows="[]">
  <template #empty>
    <GTEmptyState title="Ingen medlemmer endnu" :heading-level="3">
      <GTButton size="sm">Inviter</GTButton>
    </GTEmptyState>
  </template>
</GTTable>
```

Without `emptyText` or `#empty` an empty table renders an empty body, as before.

### Under the rows {#footer}

The `footer` slot is for how many there are, or for buttons that show more. It is outside the
`<table>`, and stays in view when wide rows scroll sideways.

```vue
<GTTable :columns="columns" :rows="rows">
  <template #footer>
    <span>20 of 80 members</span>
    <GTButton size="sm" variant="outlined" @click="more">Show more</GTButton>
  </template>
</GTTable>
```

### Width of the labels in stacked rows {#label-width}

With `responsive`, a stacked row shows the column's label before its value. The labels take 35 % of
the row, so that the values line up. With `fit-labels` they are as wide as the longest label, up to half
of the row, whatever the language:

```vue
<GTTable :columns="columns" :rows="rows" responsive fit-labels />
```

For a width of your own, without `fit-labels`, set `--gt-table-label-width` when the labels are short and the
values long, such as e-mail addresses:

```css
.members {
  --gt-table-label-width: 5rem;
}
```

```vue
<GTTable class="members" :columns="columns" :rows="rows" responsive />
```

Give it a length or a percentage. A label that is wider wraps. With `max-content` each label takes
the width it needs, and the values no longer line up.

### Reorderable rows {#reorderable}

For rows whose order is the data, such as the items of a menu. Each row starts with a grip and Move
up / Move down buttons, as in the [sortable list](/vue/sortable-list). Bind `v-model:rows` to take
the new order, and give every row a unique id in `id`, or name the field with `row-key`.

```vue
<script setup>
import { ref } from 'vue';

const columns = [
  { key: 'label', label: 'Item' },
  { key: 'type', label: 'Type' },
];
const items = ref([
  { id: 'home', label: 'Home', type: 'Page' },
  { id: 'venues', label: 'Venues', type: 'List' },
]);
</script>

<template>
  <GTTable v-model:rows="items" :columns="columns" reorderable caption="Navigation items" />
</template>
```

- Drag the grip with a mouse, a finger or a pen; Escape puts the row back. Alt+Up and Alt+Down move
  the row while its grip has focus. Focus follows the row, and the new position is read out.
- The table shows the order of `rows`. Until you update them, the row stays where it was, so a move
  you do not accept is undone by itself.
- `sortable` columns and `sortBy` are ignored: a sorted view has no order to change.
- Selected rows stay selected. An open cell editor is saved first; while its value is rejected, no
  row can be moved.
- `move(from, to)` on the table moves a row from outside, with indexes into `rows`. Use it for
  [moves from a menu](/vue/sortable-list#move): it reads the new position out and keeps focus.
- With `hide-moves`, offer the same moves another way, for example in such a menu, for people who can neither drag nor use a keyboard
  ([WCAG 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)).

### A column without a visible header {#hidden-header}

Set `labelHidden` on a column whose content speaks for itself, such as a menu. Screen readers still
read the header, also where `responsive` stacks the rows.

```js
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'menu', label: 'Actions', labelHidden: true },
];
```

### Editable cells

Mark a column `editable`. The cell opens a text input on click, Enter or F2; Enter saves, Escape
cancels, and moving focus out of the cell saves. Focus returns to the cell after saving or
cancelling. Nothing is emitted when the value did not change. Update `rows` yourself in `@edit`,
or reject the value with `fail(message)`, at once or after a failed request:

```vue
<script setup lang="ts">
import type { TableEditEvent } from '@grundtone/vue';

const columns = [
  { key: 'name', label: 'Navn', editable: true },
  { key: 'email', label: 'E-mail', editable: true },
];

async function onEdit({ rowIndex, column, value, fail }: TableEditEvent) {
  if (!String(value).trim()) return fail('Feltet må ikke være tomt');
  const ok = await save(rowIndex, column.key, value);
  if (ok) rows.value[rowIndex][column.key] = value;
  else fail('Kunne ikke gemme');
}
</script>

<template>
  <GTTable :columns="columns" :rows="rows" @edit="onEdit" />
</template>
```

A custom editor goes in `#edit-{key}`. Bind `attrs` on the control for its name and error wiring,
call `update` with the draft and `save` / `cancel` when done (Enter and Escape also work):

```vue
<template #edit-role="{ value, update, save, attrs }">
  <select v-bind="attrs" :value="value" @change="update($event.target.value); save()">
    <option>Admin</option>
    <option>Medlem</option>
  </select>
</template>
```

---

## Accessibility

- Editable cells are in the tab order and described by `editHint`; non-editable tables are
  unchanged.
- The editor is named by `editLabel` (column and row). A rejected save sets `aria-invalid` and
  `aria-describedby` to the error text, and the message is announced through the status region.
- Escape in the editor is stopped there, so it does not also close a surrounding dialog.
- Enter in a `<textarea>` editor inserts a line break; call `save` yourself there.

---

## CSS classes

See [Design System Table reference](/web/c-table) for all available CSS classes and variants.
