<script setup lang="ts">
  import { computed, inject } from 'vue';
  import { GTIcon } from '../../atoms/Icon';
  import NavChevron from '../NavLink/NavChevron.vue';
  import { TREE_VIEW_KEY } from './context';
  import { isParent, type TreeEntry } from './tree';
  import type { TreeViewNodeSlotProps } from './types';

  // One treeitem and, when expanded, its group of children. Internal to
  // GTTreeView, which provides the state through TREE_VIEW_KEY.
  const props = defineProps<{ entry: TreeEntry }>();

  defineSlots<{
    marker?: (props: TreeViewNodeSlotProps) => unknown;
  }>();

  const ctx = inject(TREE_VIEW_KEY)!;
  const base = ctx.base;

  const node = computed(() => props.entry.node);
  const parent = computed(() => isParent(node.value));
  const expanded = computed(
    () => parent.value && ctx.isExpanded(node.value.id),
  );
  const children = computed(() =>
    expanded.value
      ? node.value.children!.map(child => ctx.index.value.get(child.id)!)
      : [],
  );
</script>

<template>
  <li
    role="treeitem"
    :class="`${base}__item`"
    :aria-level="entry.level"
    :aria-setsize="entry.setsize"
    :aria-posinset="entry.posinset"
    :aria-expanded="parent ? (expanded ? 'true' : 'false') : undefined"
    :aria-selected="ctx.isSelected(node.id) ? 'true' : 'false'"
    :aria-labelledby="ctx.labelId(entry)"
    :tabindex="ctx.currentId.value === node.id ? 0 : -1"
    :data-tree-key="entry.key"
    @focus.self="ctx.onFocus(node.id)"
  >
    <div
      :class="[
        `${base}__row`,
        {
          [`${base}__row--actions`]:
            ctx.hasActions.value && ctx.actionsId.value === node.id,
        },
      ]"
      :style="{ '--gt-tree-view-level': entry.level - 1 }"
      @click="ctx.onRowClick(node)"
      @pointerenter="ctx.onHover(node.id)"
    >
      <span
        v-if="parent"
        :class="[`${base}__toggle`, { [`${base}__toggle--open`]: expanded }]"
        aria-hidden="true"
        @click.stop="ctx.onChevronClick(node)"
      >
        <NavChevron :class="`${base}__chevron`" />
      </span>
      <span v-else :class="`${base}__toggle`" aria-hidden="true" />
      <GTIcon
        v-if="node.icon"
        :name="node.icon"
        size="sm"
        :class="`${base}__icon`"
      />
      <span :id="ctx.labelId(entry)" :class="`${base}__text`">
        <span :class="`${base}__label`">{{ node.label }}</span>
        <template v-if="node.modified">
          <span :class="`${base}__modified`" aria-hidden="true" />
          <span class="sr-only">, {{ ctx.props.modifiedLabel }}</span>
        </template>
        <template v-if="node.favourite">
          <GTIcon
            v-if="ctx.props.favouriteIcon"
            :name="ctx.props.favouriteIcon"
            size="sm"
            :class="`${base}__favourite`"
          />
          <span class="sr-only">, {{ ctx.props.favouriteLabel }}</span>
        </template>
        <slot name="marker" :node="node" />
        <span
          v-if="node.badge !== undefined && node.badge !== ''"
          :class="`${base}__badge`"
          ><span class="sr-only">, </span>{{ node.badge }}</span
        >
      </span>
    </div>
    <ul v-if="children.length" role="group" :class="`${base}__group`">
      <TreeViewNode
        v-for="child in children"
        :key="child.node.id"
        :entry="child"
      >
        <template v-if="$slots.marker" #marker="scope">
          <slot name="marker" v-bind="scope" />
        </template>
      </TreeViewNode>
    </ul>
  </li>
</template>
