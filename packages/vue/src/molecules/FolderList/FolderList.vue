<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTNavLink, GTNavList } from '../NavLink';
  import { hasMediaDragPayload, readMediaDragPayload } from '../MediaGrid/drag';
  import type { MediaId } from '../MediaGrid/types';
  import type { FolderDropDetail, FolderItem, FolderListProps } from './types';

  const props = withDefaults(defineProps<FolderListProps>(), {
    current: null,
    allLabel: 'All files',
    allCount: undefined,
    countLabel: (count: number) => (count === 1 ? '1 file' : `${count} files`),
    label: 'Folders',
    droppable: true,
  });

  const emit = defineEmits<{
    select: [id: MediaId | null];
    drop: [detail: FolderDropDetail];
  }>();

  defineSlots<{
    actions?: (props: { item: FolderItem }) => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-folder-list`);

  /** Folder under the pointer during a media drag ('all' for the first item). */
  const over = ref<string | null>(null);
  const keyOf = (id: MediaId | null) => (id === null ? 'all' : `f:${id}`);

  /**
   * GTNavLink forwards listeners to its <li>; only a click on the folder's own
   * button selects it, not one inside the actions slot.
   */
  function onClick(id: MediaId | null, e: MouseEvent) {
    const link = (e.target as Element | null)?.closest(
      `.${p.value}-nav-link__link`,
    );
    if (!link || !(e.currentTarget as Element).contains(link)) return;
    emit('select', id);
  }

  function onDragOver(id: MediaId | null, e: DragEvent) {
    if (!props.droppable || !hasMediaDragPayload(e.dataTransfer)) return;
    // preventDefault is what makes the element a drop target.
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    over.value = keyOf(id);
  }

  function onDragLeave(id: MediaId | null, e: DragEvent) {
    const to = e.relatedTarget as Node | null;
    if (to && (e.currentTarget as Element).contains(to)) return;
    if (over.value === keyOf(id)) over.value = null;
  }

  function onDrop(id: MediaId | null, e: DragEvent) {
    over.value = null;
    if (!props.droppable) return;
    const payload = readMediaDragPayload(e.dataTransfer);
    if (!payload) return;
    e.preventDefault();
    emit('drop', { folderId: id, payload });
  }

  function itemClass(id: MediaId | null) {
    return [
      `${base.value}__item`,
      { [`${base.value}__item--drop-target`]: over.value === keyOf(id) },
    ];
  }
</script>

<template>
  <GTNavList :class="base" :aria-label="label">
    <GTNavLink
      as="button"
      current-type="true"
      :current="current === null"
      :class="itemClass(null)"
      @click="onClick(null, $event)"
      @dragenter="onDragOver(null, $event)"
      @dragover="onDragOver(null, $event)"
      @dragleave="onDragLeave(null, $event)"
      @drop="onDrop(null, $event)"
    >
      <span :class="`${base}__name`">{{ allLabel }}</span>
      <template v-if="allCount !== undefined">
        <span :class="`${base}__count`" aria-hidden="true">{{ allCount }}</span>
        <span class="sr-only">, {{ countLabel(allCount) }}</span>
      </template>
    </GTNavLink>
    <GTNavLink
      v-for="item in items"
      :key="item.id"
      as="button"
      current-type="true"
      :icon="item.icon"
      :current="current === item.id"
      :class="itemClass(item.id)"
      @click="onClick(item.id, $event)"
      @dragenter="onDragOver(item.id, $event)"
      @dragover="onDragOver(item.id, $event)"
      @dragleave="onDragLeave(item.id, $event)"
      @drop="onDrop(item.id, $event)"
    >
      <span :class="`${base}__name`">{{ item.name }}</span>
      <template v-if="item.count !== undefined">
        <span :class="`${base}__count`" aria-hidden="true">{{
          item.count
        }}</span>
        <span class="sr-only">, {{ countLabel(item.count) }}</span>
      </template>
      <template v-if="$slots.actions" #actions>
        <span :class="`${base}__actions`">
          <slot name="actions" :item="item" />
        </span>
      </template>
    </GTNavLink>
  </GTNavList>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-folder-list {
    .#{$prefix}-nav-link__label {
      display: flex;
      align-items: baseline;
      gap: tokens.space('sm');
    }

    &__name {
      flex: 1 1 auto;
      min-width: 0;
      overflow-wrap: anywhere;
    }

    &__count {
      flex-shrink: 0;
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      font-variant-numeric: tabular-nums;
    }

    &__actions {
      display: inline-flex;
      flex-shrink: 0;
    }

    // Drop target: a dashed primary outline and a tint, not colour alone.
    &__item--drop-target
      > .#{$prefix}-nav-link__row
      > .#{$prefix}-nav-link__link {
      background: color-mix(in srgb, tokens.color('primary') 12%, transparent);
      outline: 2px dashed tokens.color('primary');
      outline-offset: -2px;
    }
  }
</style>
