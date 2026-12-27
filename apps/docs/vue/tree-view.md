# Tree View

A hierarchical list for files and folders or a document outline. Follows the WAI-ARIA tree pattern:
one tab stop, arrow keys, `*` and type-ahead. Only expanded branches are rendered, so large trees stay
light. Row actions (for example a [`GTOverflowMenu`](/vue/overflow-menu)) follow the hovered or
focused row.

## Demo

<TreeViewDemo />

## Installation

```vue
<script setup>
import { GTTreeView } from '@grundtone/vue';
</script>
```

In Nuxt, `GTTreeView` is auto-imported.

## When to use

Use it where people move through a hierarchy and act on its items: the files of a project, the
sections of a document. For site navigation use links, e.g. [`GTNavList`](/vue/nav-link); for one
level of folders, [`GTFolderList`](/vue/folder-list).

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { GTTreeView, type TreeId, type TreeNode } from '@grundtone/vue';

const items: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    icon: 'folder',
    children: [
      { id: 'main', label: 'main.ts', icon: 'file-text', modified: true },
      { id: 'app', label: 'App.vue', icon: 'file-text' },
    ],
  },
  { id: 'readme', label: 'README.md', icon: 'file', favourite: true },
];

const expanded = ref<TreeId[]>(['src']);
const selected = ref<TreeId | null>(null);
</script>

<template>
  <GTTreeView
    v-model:expanded="expanded"
    v-model:selected="selected"
    :items="items"
    label="Project files"
    @select="node => open(node.id)"
  >
    <template #actions="{ node }">
      <GTOverflowMenu
        :aria-label="`Actions for ${node.label}`"
        :items="[{ label: 'Rename', value: 'rename' }]"
      />
    </template>
  </GTTreeView>
</template>
```

- Without `v-model`, the tree keeps its own expanded and selected state.
- `expanded` can be an array or a `Set`; the update comes back as the same kind.
- A node with a `children` array, even an empty one, is a parent and can open.
- A click, Enter or Space selects a node and opens or closes a parent. A click on the chevron only
  opens or closes.

### Choose without opening

In an outline where a chosen row shows its settings elsewhere, a click should not fold the row as well.
With `toggle-on="chevron"` a click, Enter and Space only choose. The chevron and the Left and Right
keys open and close:

```vue
<GTTreeView v-model:selected="selected" :items="outline" toggle-on="chevron" label="Outline" />
```

### Markers

`modified: true` shows a dot and `favourite: true` marks a favourite; both are read after the label
(`modifiedLabel`, `favouriteLabel`). The icon set has no star yet, so a favourite has no visible
mark until you pass `favouriteIcon`. Anything else goes in `#marker`, which is part of the row's
accessible name:

```vue
<GTTreeView :items="items" favourite-icon="tag">
  <template #marker="{ node }">
    <GTBadge v-if="node.id === 'readme'" size="sm" variant="neutral">Pinned</GTBadge>
  </template>
</GTTreeView>
```

`badge` puts short text at the end of the row, e.g. a count.

### Row actions

`#actions` is rendered once, beside the tree and outside every treeitem, and moves to the hovered row
or, without a pointer, to the focused one. No control is nested inside a treeitem, so the tree stays
valid and its keys keep working. From a focused row, Tab moves into the actions and Shift+Tab goes
back. While focus is in the actions they stay on their row. The row reserves
`--gt-tree-view-actions-size` (default `2.5rem`) at its end for them.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `TreeNode[]` | — | Root nodes (required) |
| `v-model:expanded` | `TreeId[] \| Set<TreeId>` | — | Ids of open nodes |
| `v-model:selected` | `TreeId \| null` | — | Id of the selected node |
| `toggleOn` | `'row' \| 'chevron'` | `'row'` | What opens and closes a parent; with `chevron`, choosing does not |
| `label` | `string` | `'Files'` | Accessible name of the tree |
| `modifiedLabel` | `string` | `'modified'` | Screen-reader text for the modified dot |
| `favouriteLabel` | `string` | `'favourite'` | Screen-reader text for a favourite |
| `favouriteIcon` | `string` | — | Icon name shown for favourites |
| `actionsLabel` | `(node: TreeNode) => string` | `` `Actions for ${label}` `` | Accessible name of the actions group |

### TreeNode

| Property | Type | Description |
|----------|------|-------------|
| `id` | `string \| number` | Unique in the whole tree |
| `label` | `string` | Row text; type-ahead matches it |
| `icon` | `string` | GTIcon name before the label |
| `children` | `TreeNode[]` | Child nodes; makes the node a parent |
| `badge` | `string \| number` | Short text at the end of the row |
| `modified` | `boolean` | Show the modified dot |
| `favourite` | `boolean` | Mark as a favourite |

### Exported types

| Type | Description |
|------|-------------|
| `TreeViewProps` | The props above |
| `TreeNode` | One node |
| `TreeId` | `string \| number`, a node id |
| `TreeViewNodeSlotProps` | `{ node: TreeNode }`, the scope of both slots |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `select` | `(node: TreeNode)` | A node is chosen by click, Enter or Space |
| `toggle` | `(node: TreeNode, expanded: boolean)` | A parent opened or closed |
| `update:expanded` | `TreeId[] \| Set<TreeId>` | For `v-model:expanded` |
| `update:selected` | `TreeId \| null` | For `v-model:selected` |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `actions` | `{ node }` | Controls for the hovered or focused row |
| `marker` | `{ node }` | Extra markers after the label, part of its name |

## Keyboard

The tree is one tab stop: the selected node, or the first one.

| Key | Action |
|-----|--------|
| Down / Up | Next / previous visible node |
| Right | Open a closed parent; on an open one, go to its first child |
| Left | Close an open parent; otherwise go to the parent |
| Home / End | First / last visible node |
| Enter, Space | Select; also open or close a parent, unless `toggleOn` is `chevron` |
| `*` | Open every parent at the same level |
| A letter | Next visible node whose label starts with it |
| Tab | To the row actions, then out of the tree |

## Accessibility

- `role="tree"` with `treeitem` and `group`; every treeitem has `aria-level`, `aria-setsize`,
  `aria-posinset`, `aria-selected` and, on parents, `aria-expanded`.
- A treeitem is named by the content of its row; browsers leave its nested group out of the name.
  Markers and the badge are part of that name.
- The selected row has a tint, bold text and an inset bar, not colour alone. The chevron turns
  without motion under `prefers-reduced-motion`.
- Row actions are a separate `role="group"` named by `actionsLabel`, outside the tree.

## CSS Classes

| Class | Description |
|-------|-------------|
| `gt-tree-view` | Wrapper (tree and actions) |
| `gt-tree-view__tree` / `__group` | The tree and a group of children |
| `gt-tree-view__item` | A treeitem |
| `gt-tree-view__row` | The visible row; `--actions` while it shows the actions |
| `gt-tree-view__toggle` / `__chevron` | Chevron of a parent; `--open` when open |
| `gt-tree-view__icon` / `__label` / `__badge` | Icon, label and badge |
| `gt-tree-view__modified` / `__favourite` | Markers |
| `gt-tree-view__actions` | The row actions |

Plain CSS (without the `gt-` prefix): `.tree-view` with the same elements.

## CSS Tokens

| Token | Default | Description |
|-------|---------|-------------|
| `--gt-tree-view-indent` | `1rem` | Indentation per level |
| `--gt-tree-view-actions-size` | `2.5rem` | Space a row reserves for its actions |
| `--gt-tree-view-level` | `0` | Depth of a row; set by the component, set it yourself in plain CSS |

Set the first two on `.gt-tree-view` (or a class on the component):

```css
.outline.gt-tree-view {
  --gt-tree-view-indent: 1.5rem;
}
```

Colours come from `--color-text`, `--color-text-secondary`, `--color-surface-alt`,
`--color-primary` and `--color-focus`.
