import type { ComputedRef, InjectionKey } from 'vue';
import type { TreeEntry } from './tree';
import type { TreeId, TreeNode, TreeViewProps } from './types';

/** What GTTreeView shares with its recursive rows. */
export interface TreeViewContext {
  base: ComputedRef<string>;
  props: TreeViewProps;
  index: ComputedRef<Map<TreeId, TreeEntry>>;
  /** The node that holds the tree's tab stop */
  currentId: ComputedRef<TreeId | null>;
  /** The row the actions are shown beside */
  actionsId: ComputedRef<TreeId | null>;
  hasActions: ComputedRef<boolean>;
  isExpanded: (id: TreeId) => boolean;
  isSelected: (id: TreeId) => boolean;
  labelId: (entry: TreeEntry) => string;
  onRowClick: (node: TreeNode) => void;
  onChevronClick: (node: TreeNode) => void;
  onFocus: (id: TreeId) => void;
  onHover: (id: TreeId) => void;
}

export const TREE_VIEW_KEY: InjectionKey<TreeViewContext> =
  Symbol('gt-tree-view');
