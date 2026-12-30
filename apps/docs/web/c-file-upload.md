# File Upload

Modern drop zone for file attachment. Drag-and-drop or click to select. Shows file list with size and remove button.

---

## When to use

Use only when file upload is strictly necessary for your solution. Clearly state accepted formats and max size.

---

## Do's and don'ts

<DosDonts>
  <DoItem>Show accepted formats and max file size</DoItem>
  <DoItem>Validate file type and size before upload</DoItem>
  <DoItem>Give positive feedback when file is uploaded</DoItem>
  <DontItem>Use file upload unless strictly necessary</DontItem>
  <DontItem>Let users waste time uploading invalid files</DontItem>
</DosDonts>

---

## Classes

| Class | Description |
| --- | --- |
| `.file-upload__dropzone` | Drop zone area |
| `.file-upload__dropzone--dragover` | Active drag state |
| `.file-upload__dropzone--error` | Error state |
| `.file-upload__dropzone--disabled` | Disabled state |
| `.file-upload__icon` | Upload icon |
| `.file-upload__text` | "Drag files here" text |
| `.file-upload__hint` | Format/size hint |
| `.file-upload__input` | Hidden file input |
| `.file-upload__button` | On a `.btn`, in place of the drop zone; `--error` and `--disabled` |
| `.file-upload__button-input` | The file input over that button |
| `.file-upload__files` | File list |
| `.file-upload__file` | Single file row |
| `.file-upload__filename` | File name (truncated) |
| `.file-upload__filesize` | File size |
| `.file-upload__remove` | Remove button |
| `.file-upload__upload` | Upload row; `--error` when it failed |
| `.file-upload__upload-error-row` | Error text and retry button |
| `.file-upload__retry` | Retry button. Leave it out when a retry cannot help |

---

## Only a button

A button in place of the drop zone. The input lies unseen over it, so it is the browser's own control
that is clicked and focused. Name it with the label and the text on the button:

```html
<label for="logo" id="logo-label" class="input-label">Logo</label>
<span class="btn btn--outlined btn--md file-upload__button">
  <span id="logo-button">Choose picture</span>
  <input
    type="file"
    id="logo"
    class="file-upload__button-input"
    aria-labelledby="logo-label logo-button"
  />
</span>
```

---

## Accessibility

- Hidden `<input type="file">` for native file picker
- Label associated via `for`/`id`
- Error text with `role="alert"`
- Remove buttons with descriptive `aria-label`

---

## References

- [GOV.UK File Upload](https://design-system.service.gov.uk/components/file-upload/)
