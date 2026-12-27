/** Id of a tree node; unique within the whole tree. */
export type TreeId = string | number;

/** One node in a GTTreeView: a file, a folder or an outline heading. */
export interface TreeNode {
  /** Stable id, unique within the tree; used by `expanded` and `selected` */
  id: TreeId;
  /** Visible label; also what type-ahead matches */
  label: string;
  /** Icon name from the icon registry, shown before the label */
  icon?: string;
  /** Child nodes. A node with children (even an empty array) can expand. */
  children?: TreeNode[];
  /** Short text at the end of the row, e.g. a count; read after the label */
  badge?: string | number;
  /** Show the "modified" dot (unsaved changes) */
  modified?: boolean;
  /** Mark as a favourite (icon from `favouriteIcon`, text from `favouriteLabel`) */
  favourite?: boolean;
}

/** Slot props for `#actions` and `#marker`. */
export interface TreeViewNodeSlotProps {
  node: TreeNode;
}

/**
 * Hierarchical list of files, folders or outline headings following the
 * WAI-ARIA tree pattern: one tab stop, arrow keys, Home / End, `*` and
 * type-ahead. Only expanded branches are rendered. Row actions sit beside the
 * tree, outside the treeitems, and follow the hovered or focused row.
 */
export interface TreeViewProps {
  /** Root nodes */
  items: TreeNode[];
  /** Ids of expanded nodes (v-model:expanded); an array or a Set, emitted back as the same kind */
  expanded?: readonly TreeId[] | ReadonlySet<TreeId>;
  /** Id of the selected node (v-model:selected) */
  selected?: TreeId | null;
  /**
   * What opens and closes a parent. `row`: a click, Enter and Space choose it
   * and fold it. `chevron`: they only choose it; the chevron and the arrow
   * keys fold it. Default 'row'
   */
  toggleOn?: 'row' | 'chevron';
  /** Accessible name of the tree */
  label?: string;
  /** Screen-reader text for the modified dot */
  modifiedLabel?: string;
  /** Screen-reader text for a favourite */
  favouriteLabel?: string;
  /** Icon name for favourites; without it only the screen-reader text marks them (or use `#marker`) */
  favouriteIcon?: string;
  /** Accessible name of the actions beside a row; receives the node */
  actionsLabel?: (node: TreeNode) => string;
}
