import type { TreeId, TreeNode } from './types';

/** Where a node sits in the tree. */
export interface TreeEntry {
  node: TreeNode;
  parent: TreeEntry | null;
  /** 1 for root nodes (aria-level) */
  level: number;
  /** 1-based position among its siblings (aria-posinset) */
  posinset: number;
  /** Number of siblings, itself included (aria-setsize) */
  setsize: number;
  /** Sequential number, safe to use in DOM ids */
  key: number;
}

/** A node with a children array, even an empty one, can expand. */
export const isParent = (node: TreeNode) => Array.isArray(node.children);

/** Every node by id, collapsed branches included (one pass over the tree). */
export function indexTree(items: readonly TreeNode[]): Map<TreeId, TreeEntry> {
  const index = new Map<TreeId, TreeEntry>();
  const walk = (nodes: readonly TreeNode[], parent: TreeEntry | null) => {
    nodes.forEach((node, i) => {
      const entry: TreeEntry = {
        node,
        parent,
        level: parent ? parent.level + 1 : 1,
        posinset: i + 1,
        setsize: nodes.length,
        key: index.size,
      };
      index.set(node.id, entry);
      if (node.children) walk(node.children, entry);
    });
  };
  walk(items, null);
  return index;
}

/** Nodes a reader can reach, in order: roots and the children of expanded nodes. */
export function visibleIds(
  items: readonly TreeNode[],
  isExpanded: (id: TreeId) => boolean,
): TreeId[] {
  const out: TreeId[] = [];
  const walk = (nodes: readonly TreeNode[]) => {
    for (const node of nodes) {
      out.push(node.id);
      if (node.children && isExpanded(node.id)) walk(node.children);
    }
  };
  walk(items);
  return out;
}
