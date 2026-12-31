import type { SortableAnnounceContext } from '../SortableList';

export type TableVariant = 'default' | 'borderless' | 'zebra';
export type TableDensity = 'normal' | 'compact' | 'extra-compact';
export type SortDirection = 'asc' | 'desc';
/**
 * A named step of the breakpoint scale. `sm` is 40rem (640px), the default;
 * md 768px, lg 1024px, xl 1280px, 2xl 1536px.
 */
export type TableStackBreakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface TableColumn {
  /** Unique key matching the row data property */
  key: string;
  /** Column header label */
  label: string;
  /**
   * Keep the header for screen readers only, e.g. over a column of menus, also
   * where `responsive` stacks the rows
   */
  labelHidden?: boolean;
  /** Right-align numeric column */
  numeric?: boolean;
  /** Enable sorting on this column */
  sortable?: boolean;
  /** Fixed width (CSS value) */
  width?: string;
  /**
   * Cells in this column can be edited in place (click, Enter or F2). Saving
   * emits `edit`; a text input is used unless an `#edit-{key}` slot is given.
   */
  editable?: boolean;
}

/** Payload of GTTable's `edit` event. */
export interface TableEditEvent {
  /** The row object, as passed in `rows` */
  row: Record<string, unknown>;
  /** Index of the row in `rows` (not its sorted position) */
  rowIndex: number;
  /** The edited column */
  column: TableColumn;
  /** The new value (a string from the default text input) */
  value: unknown;
  /** The value before the edit */
  previousValue: unknown;
  /**
   * Reject the edit. The cell reopens with the rejected value and `message`
   * as its error. Can be called at once or later, e.g. after a failed save.
   */
  fail: (message: string) => void;
}

/** Scope of the `#edit-{key}` slot (a custom editor). */
export interface TableEditSlotProps {
  row: Record<string, unknown>;
  column: TableColumn;
  /** Current draft value */
  value: unknown;
  /** Set the draft value */
  update: (value: unknown) => void;
  /** Save the draft (same as Enter) */
  save: () => void;
  /** Discard the draft (same as Escape) */
  cancel: () => void;
  /** Error message from a rejected save, if any */
  error: string | undefined;
  /** Bind on the editor control: id, aria-label, aria-invalid, aria-describedby */
  attrs: Record<string, string | undefined>;
}

export interface TableProps {
  /** Column definitions */
  columns: TableColumn[];
  /** Row data — array of objects keyed by column.key. `v-model:rows` with `reorderable` */
  rows: Record<string, unknown>[];
  /** Visual variant */
  variant?: TableVariant;
  /** Row density */
  density?: TableDensity;
  /**
   * Stack rows on mobile. The labels take 35 % of a stacked row; set the CSS
   * variable `--gt-table-label-width` for another width
   */
  responsive?: boolean;
  /**
   * With `responsive`, the labels of stacked rows are as wide as the longest of
   * them, up to half of the row, instead of a fixed width
   */
  fitLabels?: boolean;
  /**
   * With `responsive`, stack rows below this breakpoint instead of the default
   * `sm` (40rem). Has no effect without `responsive`.
   */
  stackBelow?: TableStackBreakpoint;
  /** Enable row selection with checkboxes */
  selectable?: boolean;
  /** Selected row indices (v-model) */
  modelValue?: number[];
  /**
   * Rows can be put in order: by their grip, Alt+Arrow keys on it, or Move up /
   * Move down buttons. Bind `v-model:rows` to take the new order. The rows keep
   * the order of `rows`, so sorting by column is off
   */
  reorderable?: boolean;
  /** Field with each row's unique id, needed by `reorderable` */
  rowKey?: string;
  /** Name of a row for screen readers. Default: the text of the first column */
  rowText?: (row: Record<string, unknown>) => string;
  /**
   * Leave out the Move up and Move down buttons. Offer the same moves another
   * way, such as in a menu: not everyone can drag or use a keyboard
   */
  hideMoves?: boolean;
  /**
   * Up and Down move the row while its grip has focus, without Alt too. The
   * page no longer scrolls with those keys there
   */
  arrowKeys?: boolean;
  /** Header of the column with the grips, for screen readers */
  orderLabel?: string;
  /** Accessible name of each grip */
  handleLabel?: string;
  /** Accessible name of each Move up button */
  moveUpLabel?: string;
  /** Accessible name of each Move down button */
  moveDownLabel?: string;
  /** Text the live region reads after a move */
  announceMove?: (context: SortableAnnounceContext) => string;
  /** Table caption (screen readers) */
  caption?: string;
  /** Show caption visually */
  captionVisible?: boolean;
  /** Currently sorted column key */
  sortBy?: string;
  /** Current sort direction */
  sortDirection?: SortDirection;
  /** Striped rows (shorthand for variant="zebra") */
  striped?: boolean;
  /** Accessible label for the select-all checkbox. Default 'Select all rows' */
  selectAllLabel?: string;
  /** Accessible label for a row checkbox; receives the 1-based row number. Default 'Select row {n}' */
  selectRowLabel?: (row: number) => string;
  /**
   * Show placeholder rows instead of `rows` and set `aria-busy` on the table.
   * Headers stay.
   */
  loading?: boolean;
  /** Number of placeholder rows while `loading` */
  skeletonRows?: number;
  /** Screen-reader text announced (politely) when loading starts. Default 'Loading…' */
  loadingLabel?: string;
  /**
   * Text shown in one full-width row when `rows` is empty and not loading.
   * Leave unset (and no `#empty` slot) to render an empty body, as before.
   */
  emptyText?: string;
  /** BCP 47 locale that text columns are sorted by. Default 'en' */
  locale?: string;
  /** Screen-reader hint on editable cells. Default 'Press Enter to edit' */
  editHint?: string;
  /** Accessible label for the cell editor; receives the column label and the 1-based row number. Default 'Edit {column}, row {n}' */
  editLabel?: (column: string, row: number) => string;
}
