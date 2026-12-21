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

### Upload progress

Pass the uploads your code is running as `uploads`. Each gets a row with a progress bar, a done
text at 100 %, or its error and a retry button. The component does not upload anything itself:
update `progress` and `error` as your requests report, and handle `retry`.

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

Sizes (the max-size hint, the error and the file list) are written with `formatBytes` from
`@grundtone/utils`: 1024-based, one decimal below 10, Danish decimal comma (`1,5 MB`). Dropping uses
the same `useFileDrop` logic as [`GTDropZone`](/vue/drop-zone): only file drags highlight the area.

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
| `required` | `boolean` | `false` | Required field |
| `id` | `string` | auto | HTML id |
| `removeFileLabel` | `(fileName) => string` | `'Fjern …'` | Accessible name of a file's remove button |
| `dropText` | `string` | `'Træk filer hertil eller'` | Drop zone text before the browse action |
| `browseText` | `string` | `'klik for at vælge'` | Emphasised browse action text after `dropText` |
| `locale` | `string` | `'da-DK'` | Locale for the formatted file sizes |
| `maxSizeLabel` | `(size) => string` | `'Maks …'` | Size limit line; receives the formatted size |
| `tooLargeMessage` | `(fileName, size) => string` | `'… er for stor (maks …)'` | Message of the `error` event for a file over `maxSize` |
| `uploads` | `{ id, name, progress, error? }[]` | `[]` | Uploads in progress; `progress` is `0..1` |
| `uploadProgressLabel` | `(fileName) => string` | `'Upload af …'` | Accessible name of an upload's progress bar |
| `uploadDoneLabel` | `string` | `'Færdig'` | Text at 100 % |
| `retryLabel` | `string` | `'Prøv igen'` | Retry button text (the file name is added for screen readers) |

## Slots

| Slot | Description |
|------|-------------|
| `drop-text` | Replaces the whole drop zone text (`dropText` and `browseText`) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `change` | `File[]` | Files added or removed |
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

See [File Upload (Design System)](/web/c-file-upload) for full CSS reference.
