# Sortable List

A list people put in order, e.g. the items of a navigation menu. Each row has a grip on the left:
drag it with a mouse, a finger or a pen. Every row also has Move up and Move down buttons, and
Alt+Up / Alt+Down move the row while its grip has focus, so the order can be changed without
dragging.

## Demo

<SortableListDemo />

## Installation

```vue
<script setup>
import { GTSortableList } from '@grundtone/vue';
</script>
```

In Nuxt, `GTSortableList` is auto-imported.

## When to use

Use it when the order itself is the data: menu items, steps, priorities. For a grid of files that
are dragged somewhere else, use [`GTMediaGrid`](/vue/media-grid). For a table sorted by a column,
use [`GTTable`](/vue/table).

## Usage

Bind the array with `v-model`. Each item needs a unique id, in `id` unless `itemKey` names another
field.

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { GTIcon, GTOverflowMenu, GTSortableList } from '@grundtone/vue';

const nav = ref([
  { id: 'home', label: 'Home', href: '/' },
  { id: 'venues', label: 'Venues', href: '/venues' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]);
</script>

<template>
  <GTSortableList v-model="nav" aria-label="Main navigation items">
    <template #item="{ item }">
      <strong>{{ item.label }}</strong>
      <span>Links to {{ item.href }}</span>
    </template>
    <template #actions="{ item }">
      <GTOverflowMenu :items="[{ label: 'Edit' }, { label: 'Remove', danger: true }]">
        <template #trigger>
          <GTIcon name="more-horizontal" size="sm" :label="`More for ${item.label}`" />
        </template>
      </GTOverflowMenu>
    </template>
  </GTSortableList>
</template>
```

- Without `v-model`, pass `items`: the list keeps its own order and still emits both events.
- A new array from the parent replaces the order shown.
- `reorder` tells you what moved, e.g. to save only that change.

### Other languages

Every word the list says is a prop. The grip and the buttons are named by `handleLabel`,
`moveUpLabel` and `moveDownLabel`, and each is described by the item's name, from `itemText`.
`announce` returns what the live region reads after a move.

```vue
<GTSortableList
  v-model="nav"
  aria-label="Menupunkter"
  move-up-label="Flyt op"
  move-down-label="Flyt ned"
  handle-label="Træk for at flytte"
  :item-text="item => item.label"
  :announce="({ text, position, total }) => `${text} er nu nummer ${position} af ${total}`"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `v-model` | `T[]` | — | The items in their current order. Wins over `items` |
| `items` | `T[]` | — | The items, when the list keeps the order itself |
| `itemKey` | `string` | `'id'` | Field with each item's unique id |
| `itemText` | `(item: T) => string` | `label`, `name` or id | Name of an item for screen readers |
| `disabled` | `boolean` | `false` | Nothing can be moved; every control is disabled |
| `ariaLabel` | `string` | — | Accessible name of the list |
| `moveUpLabel` | `string` | `'Move up'` | Name of each Move up button |
| `moveDownLabel` | `string` | `'Move down'` | Name of each Move down button |
| `handleLabel` | `string` | `'Drag to reorder'` | Name of each grip |
| `announce` | `(c: SortableAnnounceContext) => string` | `'{text}, moved to position {position} of {total}'` | What the live region reads after a move |

`SortableAnnounceContext` is `{ item, text, position, total }`; `position` counts from 1.

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `T[]` | The new order, after every move |
| `reorder` | `{ from, to, item, items }` | Indexes before and after, the item and the new order |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `item` | `{ item, index }` | Content of a row. Default: the item's name |
| `actions` | `{ item, index }` | Controls at the end of a row, e.g. a more menu |

## Keyboard and pointer

| Input | Where | Result |
|-------|-------|--------|
| Alt+Up / Alt+Down | Grip | Move the row one place; focus stays on its grip |
| Enter, Space | Move up / Move down | Move the row one place; focus follows the row |
| Drag | Grip | The rows make room as you move; the order is set on release |
| Escape | While dragging | Put the row back where it was |

The first row's Move up and the last row's Move down are disabled. When a move disables the
focused button, focus goes to the row's grip. After every move a polite live region reads the new
position. Rows slide into place in 150 ms, and not at all under `prefers-reduced-motion`.

The list is a `ul` with `role="list"` (Safari drops list semantics from unstyled lists), each row an
`li`. The grip, the move buttons and the actions stay on one row down to 375 px; the row content
wraps.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-sortable-list` | Root; `--dragging` while a row is dragged, `--disabled` |
| `gt-sortable-list__list` | The `ul` |
| `gt-sortable-list__item` | A row; `--dragging` on the dragged row |
| `gt-sortable-list__handle` | The grip button |
| `gt-sortable-list__content` | Holds the `item` slot |
| `gt-sortable-list__moves` | Holds `__up` and `__down` |
| `gt-sortable-list__actions` | Holds the `actions` slot |

Plain CSS (without the `gt-` prefix): `.sortable-list` and the same elements. Dragging and the
keyboard moves need the Vue component or your own JS.
