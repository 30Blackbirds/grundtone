export interface CheckListItem {
  /** Item text */
  text: string;
  /** true = allowed / included (check), false = not (cross) */
  ok: boolean;
}

/**
 * List of things that are or are not allowed or included, each with a check
 * or a cross and a screen-reader prefix for the state.
 */
export interface CheckListProps {
  /** Items to list */
  items: CheckListItem[];
  /** Screen-reader prefix for items with `ok: true` */
  okLabel?: string;
  /** Screen-reader prefix for items with `ok: false` */
  notOkLabel?: string;
  /** Size preset */
  size?: 'sm' | 'md';
}
