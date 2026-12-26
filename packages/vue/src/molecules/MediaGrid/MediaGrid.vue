<script setup lang="ts">
  import { computed, nextTick, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import MediaTile from './MediaTile.vue';
  import { writeMediaDragPayload } from './drag';
  import type {
    MediaDragStartDetail,
    MediaGridProps,
    MediaId,
    MediaItem,
  } from './types';

  const props = withDefaults(defineProps<MediaGridProps>(), {
    selected: undefined,
    multiple: false,
    clickMode: 'only',
    enterMode: 'toggle',
    columns: undefined,
    loading: false,
    skeletonCount: 8,
    draggable: true,
    label: 'Files',
  });

  const emit = defineEmits<{
    'update:selected': [value: MediaId[] | MediaId | null];
    dragstart: [detail: MediaDragStartDetail];
  }>();

  defineSlots<{
    icon?: (props: { item: MediaItem }) => unknown;
    badge?: (props: { item: MediaItem }) => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-media-grid`);
  const gridId = `media-grid-${useId()}`;
  const optionId = (i: number) => `${gridId}-option-${i}`;

  const rootRef = ref<HTMLElement | null>(null);

  const selectedIds = computed<Set<MediaId>>(() => {
    const v = props.selected;
    if (Array.isArray(v)) return new Set(v);
    if (v === undefined || v === null) return new Set();
    return new Set([v]);
  });

  const isSelected = (item: MediaItem) => selectedIds.value.has(item.id);

  function firstSelectedIndex() {
    const i = props.items.findIndex(isSelected);
    return i === -1 ? 0 : i;
  }

  /** Roving tabindex: the one tile in the tab order. */
  const activeIndex = ref(firstSelectedIndex());
  /** Where a Shift range starts. */
  const anchorIndex = ref(activeIndex.value);

  watch(
    () => props.items.length,
    n => {
      if (activeIndex.value > n - 1) activeIndex.value = Math.max(0, n - 1);
      if (anchorIndex.value > n - 1) anchorIndex.value = activeIndex.value;
    },
  );

  function emitSelection(ids: MediaId[]) {
    if (props.multiple) emit('update:selected', ids);
    else emit('update:selected', ids[0] ?? null);
  }

  function rangeIds(from: number, to: number): MediaId[] {
    const [a, b] = from < to ? [from, to] : [to, from];
    return props.items
      .slice(a, b + 1)
      .filter(i => !i.disabled)
      .map(i => i.id);
  }

  function toggle(index: number) {
    const item = props.items[index];
    if (!item || item.disabled) return;
    anchorIndex.value = index;
    if (props.multiple) {
      const next = props.items
        .filter(i => (i.id === item.id ? !isSelected(i) : isSelected(i)))
        .map(i => i.id);
      emitSelection(next);
    } else {
      emitSelection(isSelected(item) ? [] : [item.id]);
    }
  }

  function selectOnly(index: number) {
    const item = props.items[index];
    if (!item || item.disabled) return;
    anchorIndex.value = index;
    emitSelection([item.id]);
  }

  function selectRange(index: number) {
    emitSelection(rangeIds(anchorIndex.value, index));
  }

  function selectAll() {
    emitSelection(props.items.filter(i => !i.disabled).map(i => i.id));
  }

  function options(): HTMLElement[] {
    return Array.from(
      rootRef.value?.querySelectorAll<HTMLElement>('[role="option"]') ?? [],
    );
  }

  /** Columns from the hint, or by counting tiles on the first rendered row. */
  function columnCount(): number {
    if (props.columns && props.columns > 0) return props.columns;
    const els = options();
    if (els.length === 0) return 1;
    const top = els[0]!.getBoundingClientRect().top;
    let n = 0;
    for (const el of els) {
      if (Math.abs(el.getBoundingClientRect().top - top) > 1) break;
      n++;
    }
    return Math.max(1, n);
  }

  function focusIndex(index: number) {
    activeIndex.value = index;
    void nextTick(() => options()[index]?.focus());
  }

  function onKeydown(e: KeyboardEvent) {
    const n = props.items.length;
    if (n === 0) return;
    const current = activeIndex.value;
    let next: number;
    const rtl =
      typeof getComputedStyle === 'function' &&
      rootRef.value !== null &&
      getComputedStyle(rootRef.value).direction === 'rtl';
    const step = rtl ? -1 : 1;

    switch (e.key) {
      case 'ArrowRight':
        next = current + step;
        break;
      case 'ArrowLeft':
        next = current - step;
        break;
      case 'ArrowDown':
        next = current + columnCount();
        break;
      case 'ArrowUp':
        next = current - columnCount();
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = n - 1;
        break;
      case ' ':
      case 'Enter':
        e.preventDefault();
        if (props.multiple && e.shiftKey) selectRange(current);
        else if (e.key === 'Enter' && props.enterMode === 'only')
          selectOnly(current);
        else toggle(current);
        return;
      case 'a':
      case 'A':
        if (props.multiple && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          selectAll();
        }
        return;
      default:
        return;
    }

    e.preventDefault();
    // Edges stop the focus; it does not wrap to the next row.
    if (next < 0 || next > n - 1) return;
    focusIndex(next);
    if (props.multiple && e.shiftKey) selectRange(next);
  }

  function onClick(index: number, e: MouseEvent) {
    activeIndex.value = index;
    if (props.multiple && e.shiftKey) selectRange(index);
    else if (
      props.multiple &&
      (props.clickMode === 'toggle' || e.metaKey || e.ctrlKey)
    )
      toggle(index);
    else selectOnly(index);
  }

  function onFocusin(e: FocusEvent) {
    const i = options().indexOf(e.target as HTMLElement);
    if (i !== -1) activeIndex.value = i;
  }

  function onDragstart(index: number, e: DragEvent) {
    const item = props.items[index];
    if (!item || item.disabled || !props.draggable) {
      e.preventDefault();
      return;
    }
    const items =
      props.multiple && isSelected(item)
        ? props.items.filter(i => isSelected(i) && !i.disabled)
        : [item];
    if (e.dataTransfer) {
      writeMediaDragPayload(
        e.dataTransfer,
        { ids: items.map(i => i.id) },
        items.map(i => i.name).join('\n'),
      );
    }
    emit('dragstart', { item, items, event: e });
  }

  const gridStyle = computed(() =>
    props.columns && props.columns > 0
      ? { gridTemplateColumns: `repeat(${props.columns}, minmax(0, 1fr))` }
      : undefined,
  );
</script>

<template>
  <div
    :id="gridId"
    ref="rootRef"
    :class="[base, { [`${base}--loading`]: loading }]"
    :style="gridStyle"
    role="listbox"
    :aria-label="label"
    :aria-multiselectable="multiple ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    @keydown="onKeydown"
    @focusin="onFocusin"
  >
    <MediaTile
      v-for="(item, i) in items"
      :id="optionId(i)"
      :key="item.id"
      :name="item.name"
      :src="item.src"
      :alt="item.alt"
      :focus="item.focus"
      :object-position="item.objectPosition"
      :meta="item.meta"
      :selected="isSelected(item)"
      :disabled="item.disabled"
      :tabindex="i === activeIndex ? 0 : -1"
      :draggable="draggable"
      @click="onClick(i, $event)"
      @dragstart="onDragstart(i, $event)"
    >
      <template v-if="$slots.icon" #icon>
        <slot name="icon" :item="item" />
      </template>
      <template v-if="$slots.badge" #badge>
        <slot name="badge" :item="item" />
      </template>
    </MediaTile>
    <template v-if="loading">
      <div
        v-for="n in skeletonCount"
        :key="`skeleton-${n}`"
        :class="`${base}__skeleton`"
        aria-hidden="true"
      >
        <span :class="`${base}__skeleton-preview`" />
        <span :class="`${base}__skeleton-line`" />
        <span
          :class="[`${base}__skeleton-line`, `${base}__skeleton-line--short`]"
        />
      </div>
    </template>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-media-grid {
    display: grid;
    grid-template-columns: repeat(
      auto-fill,
      minmax(var(--gt-media-grid-min, 10rem), 1fr)
    );
    gap: tokens.space('md');

    &__skeleton {
      display: flex;
      flex-direction: column;
      gap: tokens.space('xs');
      padding-block-end: tokens.space('sm');
      border: 1px solid tokens.color('border-light');
      border-radius: tokens.radius('md');
      overflow: hidden;
    }

    &__skeleton-preview,
    &__skeleton-line {
      display: block;
      background: tokens.color('surface-alt');
    }

    &__skeleton-preview {
      aspect-ratio: 4 / 3;
      margin-block-end: tokens.space('xs');
    }

    &__skeleton-line {
      height: 0.75rem;
      margin-inline: tokens.space('sm');
      border-radius: tokens.radius('sm');

      &--short {
        width: 50%;
      }
    }

    &__skeleton-preview,
    &__skeleton-line {
      @include tokens.skeleton-pulse;
    }
  }
</style>
