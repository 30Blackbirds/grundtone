# Drop Zone

Turns any region (a panel, a media library, a whole page section) into a drop target for files
from the desktop. While files are dragged over it, it shows a dashed outline; on drop it emits the
files.

Drag and drop is an extra. Keyboard, switch and screen-reader users cannot drag files, and many
touch devices cannot either, so always keep a visible upload button (or a
[`GTFileUpload`](/vue/file-upload)) inside the region as the main way to add files. The drop zone
itself adds no role and no tab stop.

---

## Demo

<DropZoneDemo />

---

## Usage

```vue
<template>
  <GTDropZone accept="image/*" @files="upload" @rejected="warn">
    <template #default="{ dragging }">
      <p>{{ dragging ? 'Slip for at tilføje' : 'Billeder' }}</p>
      <GTButton variant="secondary" @click="picker.click()">Vælg billeder</GTButton>
      <input ref="picker" type="file" accept="image/*" multiple hidden @change="pick" />
      <GTMediaGrid :items="items" />
    </template>
  </GTDropZone>
</template>
```

## Props

| Prop       | Type      | Default | Description                                                 |
| ---------- | --------- | ------- | ----------------------------------------------------------- |
| `accept`   | `string`  | —       | `accept` list as on a file input (`image/*,.pdf`)           |
| `disabled` | `boolean` | `false` | Ignore drags                                                |
| `as`       | `string`  | `'div'` | Element to render                                           |

## Events

| Event      | Payload  | Description                              |
| ---------- | -------- | ---------------------------------------- |
| `files`    | `File[]` | Dropped files that match `accept`        |
| `rejected` | `File[]` | Dropped files that do not match `accept` |

## Slots

| Slot      | Props          | Description                          |
| --------- | -------------- | ------------------------------------ |
| `default` | `{ dragging }` | Content; `dragging` is true on hover |

## Behaviour

- Only drags that carry files count. Text, links and in-app drags such as the tiles of
  [`GTMediaGrid`](/vue/media-grid) (`application/x-grundtone-media`) pass through, so a folder list
  inside the zone keeps working.
- `dragenter` and `dragleave` are counted, so moving over child elements does not switch the
  outline off and on.
- The same logic is available as `useFileDrop({ accept, disabled, onFiles, onRejected })`, which
  returns `{ dragging, handlers }` for `v-on`. `GTFileUpload` uses it for its drop area.
- Matching uses `fileMatchesAccept(file, accept)` from `@grundtone/utils`.

## CSS Classes

| Class                   | Description                  |
| ----------------------- | ---------------------------- |
| `.gt-drop-zone`         | Root                         |
| `.gt-drop-zone--dragging` | Files are dragged over it  |
| `.gt-drop-zone--disabled` | Disabled                   |
