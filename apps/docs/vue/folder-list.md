# Folder List

A flat list of folders with an "All" item first. The current folder is marked, each row can show a
count and an actions menu, and every row is a drop target for files dragged from
[`GTMediaGrid`](/vue/media-grid). Built on [`GTNavList` and `GTNavLink`](/vue/nav-link).

---

## Demo

<FolderListDemo />

---

## Usage

```vue
<script setup>
  import { ref } from 'vue';

  const current = ref(null); // null = "All"
  const folders = [
    { id: 'photos', name: 'Photos', count: 12 },
    { id: 'docs', name: 'Documents', count: 3 },
  ];

  function move({ folderId, payload }) {
    // payload.ids: the dragged file ids; folderId: null for "All"
  }
</script>

<template>
  <GTFolderList
    :items="folders"
    :current="current"
    :all-count="15"
    @select="current = $event"
    @drop="move"
  >
    <template #actions="{ item }">
      <GTOverflowMenu
        :aria-label="`Actions for ${item.name}`"
        :items="[
          { label: 'Rename', value: 'rename' },
          { label: 'Delete', value: 'delete', danger: true },
        ]"
      />
    </template>
  </GTFolderList>
</template>
```

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTFolderList label="Mapper" all-label="Alle filer" :count-label="n => (n === 1 ? '1 fil' : `${n} filer`)" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `FolderItem[]` | — | `{ id, name, count?, icon? }` |
| `current` | `MediaId \| null` | `null` | Current folder; `null` is "All" |
| `allLabel` | `string` | `'All files'` | Label of the first item |
| `allCount` | `number` | — | Count on the first item |
| `countLabel` | `(count: number) => string` | `'1 file'` / `'N files'` | Screen-reader text for a count |
| `label` | `string` | `'Folders'` | Accessible name of the list |
| `droppable` | `boolean` | `true` | Rows accept media drags |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `select` | `MediaId \| null` | A folder (or "All", `null`) was chosen |
| `drop` | `{ folderId, payload }` | Media was dropped; `payload` is the parsed `{ ids }` |

## Slots

| Slot | Props | Description |
| --- | --- | --- |
| `actions` | `{ item }` | Controls beside each folder (not on "All") |

## Accessibility

- A list (`role="list"`, named by `label`) of buttons. The current folder has
  `aria-current="true"`, not `"page"`: choosing a folder filters the view in place.
- Counts are hidden as digits and read as words through `countLabel` ("Photos, 12 files").
- The actions slot sits beside the folder button, not inside it, so the folder and its menu are two
  separate Tab stops and the menu keeps its own keys. A click in the slot does not select the
  folder.
- Only drags that carry `application/x-grundtone-media` highlight a row (dashed outline and tint,
  not colour alone). Files from the desktop and text are ignored.
- Drag and drop is a pointer shortcut; give keyboard users a "Move to folder" action as well.

## CSS Classes

| Class | Description |
| --- | --- |
| `.gt-folder-list` | List (also `.gt-nav-list`) |
| `.gt-folder-list__item--drop-target` | Row under a media drag |
| `.gt-folder-list__name` / `__count` | Name and count |
| `.gt-folder-list__actions` | Actions wrapper |
