import type { FocusPointValue } from '../../atoms/FocusPoint';

export type MediaId = string | number;

/** One file in a GTMediaGrid. */
export interface MediaItem {
  /** Stable id; used for selection and the drag payload */
  id: MediaId;
  /** File name, shown under the preview and used as the tile's accessible name */
  name: string;
  /** Preview image URL. Without it the `icon` slot (or a file icon) is shown */
  src?: string;
  /** Alternative text for the preview image. Defaults to empty (the name already names the tile) */
  alt?: string;
  /** Focal point of the preview image (0..1 from the left and top), kept in view when cropped */
  focus?: FocusPointValue | null;
  /** CSS `object-position` of the preview image; used when there is no `focus` */
  objectPosition?: string;
  /** Muted second line, e.g. size and date */
  meta?: string;
  /** Cannot be selected or dragged */
  disabled?: boolean;
}

/** Data in the drag payload, as JSON under MEDIA_DRAG_MIME. */
export interface MediaDragPayload {
  ids: MediaId[];
}

/** Payload of GTMediaGrid's `dragstart` event. */
export interface MediaDragStartDetail {
  /** The tile the drag started on */
  item: MediaItem;
  /** Everything being dragged: the selection when the tile is part of it, otherwise the tile */
  items: MediaItem[];
  /** The native event (dataTransfer is already filled in) */
  event: DragEvent;
}

/**
 * A responsive grid of file tiles: an APG listbox laid out as a grid, with 2D
 * arrow keys, roving tabindex, single or multiple selection (Shift ranges,
 * Cmd/Ctrl toggles), skeleton loading and dragging with a JSON payload under
 * MEDIA_DRAG_MIME. GTMediaTile is the option it renders for each item.
 */
export interface MediaGridProps {
  /** Files to show */
  items: MediaItem[];
  /** Selected id(s): an array with `multiple`, otherwise one id or null (v-model:selected) */
  selected?: MediaId[] | MediaId | null;
  /** Allow selecting several files (aria-multiselectable, Shift/Cmd/Ctrl) */
  multiple?: boolean;
  /**
   * What a plain click or tap does with `multiple`: `only` selects that file
   * alone, `toggle` adds it or takes it away and keeps the others. A finger has
   * no Cmd or Ctrl, so use `toggle` where people pick several. Default 'only'
   */
  clickMode?: 'only' | 'toggle';
  /**
   * What Enter does: `toggle` as Space, or `only` to select that file alone.
   * Default 'toggle'
   */
  enterMode?: 'only' | 'toggle';
  /**
   * Fixed number of columns. Without it the grid fills the width with tiles of
   * at least `--gt-media-grid-min` (10rem) and arrow keys read the columns from
   * the rendered layout.
   */
  columns?: number;
  /** Show skeleton tiles and set aria-busy */
  loading?: boolean;
  /** Number of skeleton tiles while loading */
  skeletonCount?: number;
  /** Tiles can be dragged (see MEDIA_DRAG_MIME) */
  draggable?: boolean;
  /** Accessible name of the listbox (or pass aria-labelledby). Default 'Files' */
  label?: string;
}

export interface MediaTileProps {
  /** DOM id of the tile (GTMediaGrid sets it) */
  id?: string;
  /** File name */
  name: string;
  /** Preview image URL */
  src?: string;
  /** Alternative text for the preview image */
  alt?: string;
  /** Focal point of the preview image (0..1 from the left and top), kept in view when cropped */
  focus?: FocusPointValue | null;
  /** CSS `object-position` of the preview image; used when there is no `focus` */
  objectPosition?: string;
  /** Muted second line */
  meta?: string;
  /** Selected state (aria-selected) */
  selected?: boolean;
  /** Disabled state (aria-disabled, not draggable) */
  disabled?: boolean;
  /** Roving tabindex: 0 for the active tile, -1 for the others */
  tabindex?: number;
  /** Tile can be dragged */
  draggable?: boolean;
}
