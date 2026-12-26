/** Any object row; `itemKey` names its id field. */
export type SortableItem = Record<string, unknown>;

/** What the live region is given after a move. */
export interface SortableAnnounceContext<
  T extends SortableItem = SortableItem,
> {
  item: T;
  /** Name of the item, from `itemText` */
  text: string;
  /** New position, counted from 1 */
  position: number;
  /** Number of items */
  total: number;
}

/** Payload of `reorder`. */
export interface SortableReorderDetail<T extends SortableItem = SortableItem> {
  /** Index before the move */
  from: number;
  /** Index after the move */
  to: number;
  /** The item that moved */
  item: T;
  /** The whole list in its new order */
  items: T[];
}

/** Slot props for `#item` and `#actions`. */
export interface SortableSlotProps<T extends SortableItem = SortableItem> {
  item: T;
  index: number;
  /** The row is the one named by `selected` */
  selected: boolean;
}

/**
 * A list people put in order: drag a row by its grip (mouse, touch or pen), or
 * use the Move up / Move down buttons or the arrow keys on the grip.
 */
export interface SortableListProps<T extends SortableItem = SortableItem> {
  /** The items in their current order. Use this or `v-model` */
  items?: T[];
  /** The items in their current order, for `v-model`. Wins over `items` */
  modelValue?: T[];
  /** Field that holds each item's unique id */
  itemKey?: string;
  /** Name of an item for screen readers. Default: its `label`, `name` or id */
  itemText?: (item: T) => string;
  /** Nothing can be moved */
  disabled?: boolean;
  /** With `disabled`: leave out the grips and the move buttons */
  hideDisabled?: boolean;
  /** Id of the selected row. It is marked, also for screen readers */
  selected?: PropertyKey;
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
  /** Accessible name of the list */
  ariaLabel?: string;
  /** Accessible name of each Move up button */
  moveUpLabel?: string;
  /** Accessible name of each Move down button */
  moveDownLabel?: string;
  /** Accessible name of each grip. Name the Alt+Arrow keys here if you like */
  handleLabel?: string;
  /** Text the polite live region reads after a move */
  announce?: (context: SortableAnnounceContext<T>) => string;
}
