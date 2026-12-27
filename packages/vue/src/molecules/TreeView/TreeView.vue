<script setup lang="ts">
  import { computed, nextTick, provide, ref, useSlots, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { typeaheadIndex } from '../OverflowMenu/typeahead';
  import TreeViewNode from './TreeViewNode.vue';
  import { TREE_VIEW_KEY } from './context';
  import { indexTree, isParent, visibleIds } from './tree';
  import type {
    TreeId,
    TreeNode,
    TreeViewNodeSlotProps,
    TreeViewProps,
  } from './types';

  const props = withDefaults(defineProps<TreeViewProps>(), {
    expanded: undefined,
    selected: undefined,
    toggleOn: 'row',
    label: 'Files',
    modifiedLabel: 'modified',
    favouriteLabel: 'favourite',
    favouriteIcon: undefined,
    actionsLabel: (node: TreeNode) => `Actions for ${node.label}`,
  });

  const emit = defineEmits<{
    select: [node: TreeNode];
    toggle: [node: TreeNode, expanded: boolean];
    'update:expanded': [expanded: TreeId[] | Set<TreeId>];
    'update:selected': [id: TreeId | null];
  }>();

  defineSlots<{
    /** Controls for the hovered or focused row, beside the tree */
    actions?: (props: TreeViewNodeSlotProps) => unknown;
    /** Extra markers after a node's label; part of its accessible name */
    marker?: (props: TreeViewNodeSlotProps) => unknown;
  }>();

  const slots = useSlots();
  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-tree-view`);
  const rootRef = ref<HTMLElement | null>(null);
  const panelRef = ref<HTMLElement | null>(null);

  const index = computed(() => indexTree(props.items));

  // ── State: controlled through v-model, or kept here ───────────────────────
  const localExpanded = ref<Set<TreeId>>(new Set());
  const expandedSet = computed<ReadonlySet<TreeId>>(() =>
    props.expanded === undefined
      ? localExpanded.value
      : new Set(props.expanded),
  );
  const localSelected = ref<TreeId | null>(null);
  const selectedId = computed(() =>
    props.selected === undefined ? localSelected.value : props.selected,
  );

  const isExpanded = (id: TreeId) => expandedSet.value.has(id);
  const isSelected = (id: TreeId) => selectedId.value === id;
  const visible = computed(() => visibleIds(props.items, isExpanded));

  /** Opens or closes parents; emits `toggle` for each node that changed. */
  function setOpen(nodes: readonly TreeNode[], open: boolean) {
    const changed = nodes.filter(
      n => isParent(n) && expandedSet.value.has(n.id) !== open,
    );
    if (!changed.length) return;
    const next = new Set(expandedSet.value);
    for (const n of changed) {
      if (open) next.add(n.id);
      else next.delete(n.id);
    }
    localExpanded.value = next;
    emit('update:expanded', props.expanded instanceof Set ? next : [...next]);
    for (const n of changed) emit('toggle', n, open);
  }

  function select(node: TreeNode) {
    const changed = selectedId.value !== node.id;
    localSelected.value = node.id;
    if (changed) emit('update:selected', node.id);
    emit('select', node);
  }

  /** Enter, Space and a click: select, and fold a parent as `toggleOn` says. */
  function activate(node: TreeNode) {
    select(node);
    if (props.toggleOn === 'row' && isParent(node))
      setOpen([node], !isExpanded(node.id));
  }

  // ── Roving tab stop ───────────────────────────────────────────────────────
  const activeId = ref<TreeId | null>(null);
  const currentId = computed<TreeId | null>(() => {
    const ids = visible.value;
    for (const id of [activeId.value, selectedId.value]) {
      if (id !== null && ids.includes(id)) return id;
    }
    // A hidden active node hands the tab stop to its nearest visible ancestor.
    let entry =
      activeId.value === null ? undefined : index.value.get(activeId.value);
    while (entry) {
      if (ids.includes(entry.node.id)) return entry.node.id;
      entry = entry.parent ?? undefined;
    }
    return ids[0] ?? null;
  });

  function focusNode(id: TreeId) {
    activeId.value = id;
    hoverId.value = null;
    const key = index.value.get(id)?.key;
    nextTick(() => {
      rootRef.value
        ?.querySelector<HTMLElement>(`[data-tree-key="${key}"]`)
        ?.focus();
    });
  }

  function onKeydown(e: KeyboardEvent) {
    const target = e.target as HTMLElement;
    if (target.getAttribute('role') !== 'treeitem') return;
    // Alt+Left, Ctrl+End and the like belong to the browser.
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const ids = visible.value;
    const id = currentId.value;
    if (id === null) return;
    const entry = index.value.get(id)!;
    const node = entry.node;
    const at = ids.indexOf(id);
    let next: TreeId | undefined;

    switch (e.key) {
      case 'ArrowDown':
        next = ids[at + 1];
        break;
      case 'ArrowUp':
        next = ids[at - 1];
        break;
      case 'ArrowRight':
        if (!isParent(node)) break;
        if (!isExpanded(id)) setOpen([node], true);
        else next = node.children![0]?.id;
        break;
      case 'ArrowLeft':
        if (isParent(node) && isExpanded(id)) setOpen([node], false);
        else next = entry.parent?.node.id;
        break;
      case 'Home':
        next = ids[0];
        break;
      case 'End':
        next = ids[ids.length - 1];
        break;
      case 'Enter':
      case ' ':
        activate(node);
        break;
      case '*':
        setOpen(entry.parent?.node.children ?? props.items, true);
        break;
      default: {
        const labels = ids.map(i => index.value.get(i)!.node.label);
        const hit = typeaheadIndex(labels, at, e.key);
        if (hit < 0) return;
        next = ids[hit];
      }
    }
    e.preventDefault();
    if (next !== undefined) focusNode(next);
  }

  function onRowClick(node: TreeNode) {
    activeId.value = node.id;
    activate(node);
  }

  function onChevronClick(node: TreeNode) {
    focusNode(node.id);
    setOpen([node], !isExpanded(node.id));
  }

  // ── Row actions: beside the tree, following the hovered or focused row ────
  // Kept out of the treeitems, so no control is nested inside one; Tab from the
  // tree reaches them, Shift+Tab goes back.
  const hasActions = computed(() => !!slots.actions);
  const hoverId = ref<TreeId | null>(null);
  const focusWithin = ref(false);
  /** While focus is in the actions they stay on their row. */
  const pinnedId = ref<TreeId | null>(null);
  const actionsId = computed<TreeId | null>(() => {
    const id =
      pinnedId.value ??
      hoverId.value ??
      (focusWithin.value ? currentId.value : null);
    return id !== null && visible.value.includes(id) ? id : null;
  });
  const actionsNode = computed(() =>
    actionsId.value === null ? null : index.value.get(actionsId.value)!.node,
  );

  const inPanel = (el: EventTarget | null) =>
    !!panelRef.value && el instanceof Node && panelRef.value.contains(el);

  function onFocusin(e: FocusEvent) {
    if (inPanel(e.target)) pinnedId.value ??= actionsId.value;
    focusWithin.value = true;
  }

  function onFocusout(e: FocusEvent) {
    const to = e.relatedTarget as Node | null;
    if (!to || !rootRef.value?.contains(to)) {
      focusWithin.value = false;
      pinnedId.value = null;
    } else if (!inPanel(to)) pinnedId.value = null;
  }

  const panelStyle = ref<Record<string, string>>({});
  watch(
    [actionsId, visible],
    () => {
      if (actionsId.value === null) return;
      const key = index.value.get(actionsId.value)!.key;
      const row = rootRef.value?.querySelector<HTMLElement>(
        `[data-tree-key="${key}"] > .${base.value}__row`,
      );
      if (!row) return;
      panelStyle.value = {
        top: `${row.offsetTop}px`,
        height: `${row.offsetHeight}px`,
      };
    },
    { flush: 'post' },
  );

  provide(TREE_VIEW_KEY, {
    base,
    props,
    index,
    currentId,
    actionsId,
    hasActions,
    isExpanded,
    isSelected,
    onRowClick,
    onChevronClick,
    onFocus: id => (activeId.value = id),
    onHover: id => (hoverId.value = id),
  });
</script>

<template>
  <div
    ref="rootRef"
    :class="base"
    @focusin="onFocusin"
    @focusout="onFocusout"
    @pointerleave="hoverId = null"
  >
    <ul
      role="tree"
      :class="`${base}__tree`"
      :aria-label="label"
      @keydown="onKeydown"
    >
      <TreeViewNode
        v-for="node in items"
        :key="node.id"
        :entry="index.get(node.id)!"
      >
        <template v-if="$slots.marker" #marker="scope">
          <slot name="marker" v-bind="scope" />
        </template>
      </TreeViewNode>
    </ul>
    <div
      v-if="hasActions && actionsNode"
      ref="panelRef"
      role="group"
      :class="`${base}__actions`"
      :aria-label="actionsLabel(actionsNode)"
      :style="panelStyle"
    >
      <slot name="actions" :node="actionsNode" />
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-tree-view {
    --gt-tree-view-indent: 1rem;
    --gt-tree-view-actions-size: 2.5rem;

    position: relative;
    min-width: 0;

    // Two classes, so a prose stylesheet's `ul` and `li` rules do not win.
    & &__tree,
    & &__group {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    & &__item {
      margin: 0;
      padding: 0;
      list-style: none;
      outline: none;

      &::before,
      &::marker {
        content: none;
      }
    }

    &__row {
      display: flex;
      align-items: center;
      gap: tokens.space('xs');
      min-height: 2rem;
      padding-block: 0.125rem;
      padding-inline: calc(
          tokens.space('xs') + var(--gt-tree-view-level, 0) *
            var(--gt-tree-view-indent)
        )
        tokens.space('sm');
      border-radius: tokens.radius('md');
      color: tokens.color('text');
      font-size: tokens.font-size('sm');
      line-height: tokens.line-height('normal');
      cursor: default;
      user-select: none;

      &:hover {
        background: tokens.color('surface-alt');
      }

      &--actions {
        padding-inline-end: calc(
          var(--gt-tree-view-actions-size) + #{tokens.space('xs')}
        );
      }
    }

    &__item:focus-visible > &__row {
      @include tokens.focus;
    }

    // Selected: tint, weight and an inset bar, as GTNavLink's current page.
    &__item[aria-selected='true'] > &__row {
      background: color-mix(in srgb, tokens.color('primary') 12%, transparent);
      font-weight: tokens.font-weight('semibold');
      box-shadow: inset 3px 0 0 tokens.color('primary');
    }

    &__toggle {
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 1.25rem;
      height: 1.25rem;
      color: tokens.color('text-secondary');
    }

    &__chevron {
      width: 0.875rem;
      height: 0.875rem;
      transform: rotate(-90deg);
    }

    &__toggle--open &__chevron {
      transform: none;
    }

    @media (prefers-reduced-motion: no-preference) {
      &__chevron {
        transition: transform tokens.duration('fast') tokens.ease('ease');
      }
    }

    &__icon {
      flex-shrink: 0;
      color: tokens.color('text-secondary');
    }

    &__text {
      display: flex;
      flex: 1 1 auto;
      align-items: center;
      gap: tokens.space('xs');
      min-width: 0;
    }

    &__label {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    &__modified {
      flex-shrink: 0;
      width: 0.5rem;
      height: 0.5rem;
      border-radius: tokens.radius('full');
      background: tokens.color('primary');
    }

    &__favourite {
      flex-shrink: 0;
      color: tokens.color('text-secondary');
    }

    &__badge {
      flex-shrink: 0;
      margin-inline-start: auto;
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('normal');
      font-variant-numeric: tabular-nums;
    }

    &__actions {
      position: absolute;
      inset-inline-end: tokens.space('xs');
      display: flex;
      align-items: center;
      gap: 0.125rem;
    }
  }
</style>
