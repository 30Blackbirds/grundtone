# Pagination

Pager for a list or table: the visible range ("1–25 of 240") and previous / next buttons, with an
optional list of page numbers. Pages are 1-based.

---

## Demo

<PaginationDemo />

---

## Usage

```vue
<script setup>
import { ref } from 'vue';
import { GTPagination } from '@grundtone/vue';

const page = ref(1);
</script>

<template>
  <GTPagination v-model:page="page" :page-size="25" :total="240" />
  <GTPagination v-model:page="page" :page-size="25" :total="240" show-pages />
</template>
```

In Nuxt, `GTPagination` is auto-imported.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTPagination aria-label="Sideinddeling" previous-label="Forrige" next-label="Næste" of-label="af" page-aria-label="Side {page}" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `page` | `number` | — | Current page, 1-based (`v-model:page`). Out-of-range values are clamped |
| `pageSize` | `number` | — | Rows per page |
| `total` | `number` | — | Total number of rows |
| `showPages` | `boolean` | `false` | Show the page-number list with ellipses |
| `siblings` | `number` | `1` | Page numbers on each side of the current page |
| `ariaLabel` | `string` | `'Pagination'` | Accessible name of the `<nav>` |
| `ofLabel` | `string` | `'of'` | Word in "1–25 of 240" |
| `previousLabel` | `string` | `'Previous'` | Previous button text |
| `nextLabel` | `string` | `'Next'` | Next button text |
| `pageAriaLabel` | `string` | `'Page {page}'` | Accessible name of a page button; `{page}` is the number |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:page` | `number` | A different page was chosen. Never emitted for the current page or beyond the ends |

## Slots

| Slot | Props | Description |
| --- | --- | --- |
| `default` | `{ from, to, total }` | Replaces the range text |

## Helper

`paginationItems(page, pageCount, siblings = 1)` returns the page numbers and `'ellipsis'` markers
the list is built from. It always includes the first and last page and never replaces a single
skipped page with an ellipsis.

## Accessibility

- A `<nav>` with an accessible name (`ariaLabel`).
- The current page button has `aria-current="page"`; page buttons are named by `pageAriaLabel`.
- Previous and next are real `<button>` elements and are `disabled` at the ends.
- Ellipses are `aria-hidden`.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-pagination` | The `<nav>` |
| `.gt-pagination__range` | Range text |
| `.gt-pagination__list` | List of buttons |
| `.gt-pagination__button` | Any button |
| `.gt-pagination__page--current` | The current page button |
| `.gt-pagination__ellipsis` | Skipped pages |

Plain CSS without the `gt-` prefix: see [Pagination (CSS)](/web/c-pagination).
