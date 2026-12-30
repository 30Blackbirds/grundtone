# File Upload

Modern drop zone with drag-and-drop, file validation, and file list. Uses upload and file icons from the icon registry.

## Demo

<FileUploadDemo />

## Installation

```vue
<script setup>
import { GTFileUpload } from '@grundtone/vue';
</script>
```

In Nuxt, `GTFileUpload` is auto-imported.

## Usage

### Basic

```vue
<GTFileUpload
  label="Vedhæft fil"
  help-text="PDF, JPG eller PNG. Maks 5MB."
  accept=".pdf,.jpg,.jpeg,.png"
  :max-size="5 * 1024 * 1024"
/>
```

### Multiple files

```vue
<GTFileUpload label="Dokumenter" multiple :max-size="10 * 1024 * 1024" />
```

### Handle files

```vue
<GTFileUpload
  label="Bilag"
  @change="files => console.log(files)"
  @error="msg => toast.error(msg)"
/>
```

### Only a button

With `compact` there is a button in place of the drop zone, for a form where one picture is a small
part. The label, the help text, the error, the file list and `uploads` are the same.

```vue
<GTFileUpload
  compact
  label="Logo"
  help-text="PNG or SVG, at most 2 MB"
  button-text="Choose picture"
  accept="image/png,image/svg+xml"
  :max-size="2 * 1024 * 1024"
/>
```

The size limit and the accepted types are not written next to the button, so say them in `help-text`. A
screen reader hears the label and the text of the button: "Logo Choose picture".

### Upload progress

Pass the uploads your code is running as `uploads`. Each gets a row with a progress bar, a done
text at 100 %, or its error and a retry button. The component does not upload anything itself:
update `progress` and `error` as your requests report, and handle `retry`.

With `uploads` set, also to an empty list, your list is the only one: the component does not list the
chosen files itself, and `change` carries only the files just chosen. Start an upload for each of them.

```vue
<GTFileUpload
  label="Billeder"
  multiple
  :uploads="[
    { id: 1, name: 'harbour.jpg', progress: 0.45 },
    { id: 2, name: 'video.mov', progress: 0.2, error: 'Forbindelsen blev afbrudt' },
  ]"
  @retry="id => restart(id)"
/>
```

The accepted types are written as `PNG, JPEG, PDF`. `image/*` and the like read as `Images`, `Audio`,
`Video`, `Text` and `All files`; for other words, set `accept-label`:

```ts
import { formatAccept } from '@grundtone/utils';

const acceptLabel = (accept: string) => formatAccept(accept, { image: 'Billeder' });
```

Set `retryable: false` on an upload that a retry cannot help, such as a file the server finds too
large. It shows the error without a retry button:

```ts
{ id: 3, name: 'concert.mov', progress: 0, error: 'Filen er for stor', retryable: false }
```

If a retry button disappears while it has keyboard focus, focus moves to that upload's row.

Sizes (the max-size hint, the error and the file list) are written with `formatBytes` from
`@grundtone/utils`: 1024-based, one decimal below 10, written in `locale` (`1.5 MB`, with `da-DK` `1,5 MB`). Dropping uses
the same `useFileDrop` logic as [`GTDropZone`](/vue/drop-zone): only file drags highlight the area.

### Other attributes {#attributes}

Attributes that are not props, such as `capture`, `title` and `aria-*`, go to the file input. `class`,
`style`, `hidden`, `inert`, `data-*` and event listeners stay on the element around the whole field.
An `aria-describedby` is added to the field's own. Without a `label`, name the field with
`aria-label`:

```vue
<GTFileUpload aria-label="Photo" accept="image/*" capture="environment" />
```

The files are not sent with a form, so a `name` has no effect. Take them from `change`.

## Danish texts

The built-in texts are English. Pass Danish ones as props:

```vue
<GTFileUpload locale="da-DK" drop-text="Træk filer hertil eller" browse-text="klik for at vælge" upload-done-label="Færdig" retry-label="Prøv igen" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Visible label |
| `helpText` | `string` | — | Help text (formats, size) |
| `errorText` | `string` | — | Error message |
| `accept` | `string` | — | Accepted MIME types |
| `maxSize` | `number` | — | Max file size in bytes |
| `multiple` | `boolean` | `false` | Allow multiple files |
| `disabled` | `boolean` | `false` | Disabled state |
| `required` | `boolean` | `false` | Required field; puts a star after the label |
| `id` | `string` | auto | HTML id |
| `removeFileLabel` | `(fileName) => string` | `'Remove …'` | Accessible name of a file's remove button |
| `dropText` | `string` | `'Drag files here or'` | Drop zone text before the browse action |
| `browseText` | `string` | `'click to browse'` | Emphasised browse action text after `dropText` |
| `compact` | `boolean` | `false` | A button in place of the drop zone |
| `buttonText` | `string` | `'Choose file'` | Text of the button with `compact` |
| `locale` | `string` | `'en'` | Locale for the formatted file sizes |
| `maxSizeLabel` | `(size) => string` | `'Max …'` | Size limit line; receives the formatted size |
| `acceptLabel` | `(accept) => string` | `'PNG, JPEG'`, `'Images'` | Accepted types line; receives `accept`. Default `formatAccept` from `@grundtone/utils`, where `image/*` is `Images` |
| `tooLargeMessage` | `(fileName, size) => string` | `'… is too large (max …)'` | Message of the `error` event for a file over `maxSize` |
| `uploads` | `{ id, name, progress, error?, retryable? }[]` | — | Uploads in progress, shown in place of the component's own file list; `progress` is `0..1`, `retryable` defaults to `true` |
| `uploadProgressLabel` | `(fileName) => string` | `'Uploading …'` | Accessible name of an upload's progress bar |
| `uploadDoneLabel` | `string` | `'Done'` | Text at 100 % |
| `retryLabel` | `string` | `'Retry'` | Retry button text (the file name is added for screen readers) |

## Slots

| Slot | Description |
|------|-------------|
| `drop-text` | Replaces the whole drop zone text (`dropText` and `browseText`) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `change` | `File[]` | The listed files, after one is added or removed. With `uploads`: the files just chosen. Not emitted when every file is refused |
| `error` | `string` | Validation error message |
| `retry` | `string \| number` | Retry clicked on a failed upload; the upload's `id` |

## Features

- **Drag-and-drop** with visual dragover state
- **Click to select** via hidden file input
- **File validation** — type and size checked before adding
- **File list** — shows name, size, remove button
- **Icons** — upload icon in drop zone, file icon per file
- **Upload progress** — `GTMeter` progress bars (`role="progressbar"`, `aria-valuenow` in percent,
  named per file), errors as alerts, a retry button per failed file
  (unless `retryable` is `false`)

See [File Upload (Design System)](/web/c-file-upload) for full CSS reference.
