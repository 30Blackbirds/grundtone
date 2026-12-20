---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/nuxt': minor
'@grundtone/mcp': patch
---

Media components:

- `GTMediaGrid` and `GTMediaTile`: a responsive grid of file tiles as an APG listbox with 2D arrow
  keys, roving tabindex, single or multiple selection (`v-model:selected`, Shift ranges, Cmd/Ctrl
  toggles, Ctrl/Cmd+A), skeleton tiles with `aria-busy` while `loading`, `icon` and `badge` slots,
  and draggable tiles that carry `{ ids }` as JSON under `application/x-grundtone-media`
  (`MEDIA_DRAG_MIME`, with `hasMediaDragPayload` and `readMediaDragPayload` helpers).
- `GTFocusPoint`: an image with a focal point in `0..1` coordinates (`v-model`), placed by click and
  moved with the arrow keys (0.01, Shift 0.1), cleared with Delete; one `role="slider"` with both
  axes in `aria-valuetext`.
- `GTFolderList`: folders with "All" first, `aria-current`, counts, an `actions` slot and rows that
  accept media drops (`drop` with `{ folderId, payload }`). Built on `GTNavList` / `GTNavLink`.
- `GTFileUpload`: optional `uploads` prop with a `GTMeter` progress bar per file, error text and a
  retry button (`retry` event). Without it the component renders as before.
- `GTNavLink`: `actions` slot beside the link, `currentType` for the `aria-current` value, and
  `type="button"` when rendered as a button.
- Design system: plain CSS for `.media-grid` / `.media-tile`, `.focus-point`, `.folder-list`, the
  upload rows, and `.nav-link__link` as a button or with `aria-current="true"`.
- Nuxt: the new components are auto-imported.
- MCP: republished so the catalog includes the new components.
