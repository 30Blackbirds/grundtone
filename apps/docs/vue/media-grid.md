# Media Grid

A responsive grid of file tiles with keyboard and pointer selection, skeleton loading and dragging.
Use it for a media library, an attachment picker or any "choose files" view. `GTMediaTile` is the
tile it renders for each item.

---

## Demo

<MediaGridDemo />

---

## Usage

```vue
<script setup>
  import { ref } from 'vue';

  const selected = ref([]);
  const items = [
    { id: 1, name: 'harbour.jpg', src: '/media/harbour.jpg', meta: '1.2 MB · 12 Dec' },
    { id: 2, name: 'brief.pdf', meta: '240 KB · 9 Dec' },
  ];
</script>

<template>
  <GTMediaGrid v-model:selected="selected" :items="items" multiple label="Media">
    <template #icon="{ item }">
      <GTIcon name="file" />
    </template>
    <template #badge="{ item }">
      <GTBadge v-if="item.id === 1" size="sm" variant="warning">Draft</GTBadge>
    </template>
  </GTMediaGrid>
</template>
```

Without `multiple`, `v-model:selected` is one id or `null`.

### Picking several by click or tap

By default a click selects one file and drops the others, as in a file manager. A finger has no Cmd
or Ctrl key, so where people pick several files, let every click add or take away:

```vue
<GTMediaGrid v-model:selected="selected" :items="items" multiple click-mode="toggle" />
```

In a library where a click opens a file, `enter-mode="only"` makes Enter do the same, and Space still
adds to the selection.

### Loading

```vue
<GTMediaGrid :items="items" :loading="pending" :skeleton-count="8" />
```

Skeleton tiles are added after the items (so "load more" keeps what is shown), hidden from
assistive technology, and the grid gets `aria-busy="true"`.

### Dragging to a folder

Tiles are draggable. The drag carries JSON `{ "ids": [...] }` under the MIME type
`application/x-grundtone-media` (exported as `MEDIA_DRAG_MIME`). When the dragged tile is part of
a multiple selection, the whole selection is dragged; otherwise only that tile.
[`GTFolderList`](/vue/folder-list) accepts it. For your own drop targets use
`hasMediaDragPayload(dataTransfer)` during `dragover` and `readMediaDragPayload(dataTransfer)` on
`drop`.

Dragging is a pointer shortcut. Offer the same move as a button or menu action for keyboard and
screen-reader users.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTMediaGrid label="Filer" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MediaItem[]` | — | `{ id, name, src?, alt?, focus?, objectPosition?, meta?, disabled? }` |
| `selected` | `MediaId[] \| MediaId \| null` | — | Selection (`v-model:selected`): array with `multiple` |
| `multiple` | `boolean` | `false` | Several files; sets `aria-multiselectable` |
| `clickMode` | `'only' \| 'toggle'` | `'only'` | What a plain click or tap does with `multiple` |
| `enterMode` | `'only' \| 'toggle'` | `'toggle'` | What Enter does |
| `columns` | `number` | — | Fixed column count. Without it the grid auto-fills tiles of at least `--gt-media-grid-min` (10rem) and reads the columns from the layout |
| `loading` | `boolean` | `false` | Skeleton tiles and `aria-busy` |
| `skeletonCount` | `number` | `8` | Number of skeleton tiles |
| `draggable` | `boolean` | `true` | Tiles can be dragged |
| `label` | `string` | `'Files'` | Accessible name of the listbox (or pass `aria-labelledby`) |

## Focal point

Tiles crop the preview to fit. Give an item a `focus` (`{ x, y }`, each `0..1` from the left and
top, the value of [`GTFocusPoint`](/vue/focus-point)) to keep that spot in view, or an
`objectPosition` string (any CSS `object-position`, e.g. `'left top'`) for a plain position. `focus`
wins when both are set; with neither the image stays centred.

```vue
<GTMediaGrid :items="[{ id: 1, name: 'band.jpg', src: '/band.jpg', focus: { x: 0.3, y: 0.2 } }]" />
```

`GTMediaTile` takes the same `focus` and `objectPosition` props.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:selected` | `MediaId[] \| MediaId \| null` | New selection |
| `dragstart` | `{ item, items, event }` | A drag started; `dataTransfer` is already filled in |

## Slots

| Slot | Props | Description |
| --- | --- | --- |
| `icon` | `{ item }` | Preview for items without `src` (a file icon by default) |
| `badge` | `{ item }` | Status badge on the preview; read as part of the tile's description |

## GTMediaTile

`GTMediaGrid` renders one tile per item. Use `GTMediaTile` on its own for a custom layout; the grid
passes these props from each item and from its own state.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | DOM id of the tile (the grid sets it) |
| `name` | `string` | — | File name (required) |
| `src` | `string` | — | Preview image URL |
| `alt` | `string` | `''` | Alternative text for the preview image |
| `focus` | `{ x, y } \| null` | — | Focal point of the preview, each `0..1` from the left and top |
| `objectPosition` | `string` | — | CSS `object-position` of the preview; used when there is no `focus` |
| `meta` | `string` | — | Muted second line |
| `selected` | `boolean` | `false` | Selected state (`aria-selected`) |
| `disabled` | `boolean` | `false` | Disabled state (`aria-disabled`, not draggable) |
| `tabindex` | `number` | `-1` | Roving tabindex: `0` for the active tile, `-1` for the others |
| `draggable` | `boolean` | `false` | Tile can be dragged |

| Slot | Description |
| --- | --- |
| `icon` | Preview when there is no `src` (a file icon by default) |
| `badge` | Status badge on the preview |

## Keyboard

| Key | Action |
| --- | --- |
| Tab | Into and out of the grid (one tab stop, roving tabindex) |
| Arrow keys | Move focus left, right, up and down a row; they stop at the edges |
| Home / End | First / last tile |
| Space | Toggle the selection of the focused tile |
| Enter | The same, or select only that tile with `enter-mode="only"` |
| Shift + arrow / Home / End | Extend the selection from the anchor (`multiple`) |
| Shift + Space | Select from the anchor to the focused tile (`multiple`) |
| Ctrl/Cmd + A | Select every enabled tile (`multiple`) |

Pointer: a click selects only that tile, or toggles it with `click-mode="toggle"`; Shift+click selects a range; Cmd/Ctrl+click toggles one
tile (`multiple`).

## Accessibility

- **Listbox, not grid.** The tiles are one list of options that only looks two-dimensional, and
  the number of columns changes with the width. An ARIA `grid` would need fixed rows and cells and
  would announce row and column positions that move on resize. A `listbox` with
  `aria-multiselectable` gives the right selection semantics ("selected", "3 of 12") in every
  screen reader; the arrow keys add the 2D movement on top.
- Each option is named by the file name (`aria-labelledby`) and described by the meta line and the
  badge (`aria-describedby`); the preview image does not repeat the name.
- Selected tiles have a thicker ring and a check mark, not colour alone. Disabled tiles have
  `aria-disabled`, can be focused, but cannot be selected or dragged.
- Ids come from `useId()`, so server and client markup match.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-media-grid` | Grid (listbox) |
| `.gt-media-grid__skeleton` | Skeleton tile |
| `.gt-media-tile` | Tile (option) |
| `.gt-media-tile--selected` / `--disabled` | States |
| `.gt-media-tile__preview` / `__image` / `__icon` | Preview area |
| `.gt-media-tile__badge` / `__check` | Badge and selected check mark |
| `.gt-media-tile__name` / `__meta` | Text lines |
