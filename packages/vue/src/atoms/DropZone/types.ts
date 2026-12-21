/**
 * Makes any region a drop target for files from the desktop: a dashed outline
 * while files are dragged over it, and a `files` event on drop. Drag and drop
 * is an extra; keep a visible upload button (or GTFileUpload) in the region as
 * the main way to add files.
 */
export interface DropZoneProps {
  /** `accept` list as on a file input (`image/*,.pdf`); other files emit `rejected` */
  accept?: string;
  /** Ignore drags */
  disabled?: boolean;
  /** Element to render as. Default `'div'` */
  as?: string;
}
