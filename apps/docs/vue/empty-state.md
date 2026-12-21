# Empty State

"Nothing here yet": a title, an optional explanation and an optional action for a list, table or
page section without content.

---

## Demo

<EmptyStateDemo />

---

## Usage

```vue
<template>
  <GTEmptyState
    title="Ingen bookinger endnu"
    text="Bookinger du opretter, vises her."
    icon="calendar"
    :heading-level="3"
  >
    <GTButton @click="create">Opret booking</GTButton>
  </GTEmptyState>
</template>
```

### After a search or a filter

Set `live` when the empty state replaces results after a user action, so screen readers hear it:

```vue
<GTEmptyState v-if="results.length === 0" title="Ingen resultater" live />
```

### In a table

Use GTTable's `#empty` slot; it renders inside the body, across all columns:

```vue
<GTTable :columns="columns" :rows="rows">
  <template #empty>
    <GTEmptyState title="Ingen medlemmer endnu" :heading-level="3" />
  </template>
</GTTable>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | What is empty (required) |
| `text` | `string` | — | Explanation or next step |
| `icon` | `string` | — | GTIcon name from the icon registry, decorative |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `2` | Heading level of the title, to fit the page outline |
| `live` | `boolean` | `false` | Adds `role="status"` so the state is announced |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Actions, e.g. a `GTButton` |
| `icon` | Custom illustration instead of `icon` (hidden from screen readers) |

## Accessibility

- The title is a real heading (`h2` by default); pick `headingLevel` so it fits the outline of the
  page around it.
- The icon is decorative and hidden from assistive technology; the title carries the meaning.
- `role="status"` is **opt-in**. A status region is announced when it appears; on page load that
  would interrupt the page being read, and empty-on-load is the common case. Use `live` when the
  state appears after a filter or a search. Some screen readers announce a status region more
  reliably when it already exists before its text changes, so keep the component mounted and swap
  its `title` when you can.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-empty-state` | Base |
| `.gt-empty-state__icon` | Icon wrapper |
| `.gt-empty-state__title` | Title heading |
| `.gt-empty-state__text` | Explanation |
| `.gt-empty-state__actions` | Action row |

The design system ships the same styles without the prefix (`.empty-state`, …) for plain HTML.
