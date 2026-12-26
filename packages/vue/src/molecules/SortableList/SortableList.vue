<script setup lang="ts" generic="T extends SortableItem">
  import { computed, nextTick, ref, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import { sortableGlyphs as icons } from './glyphs';
  import { useReorder } from './useReorder';
  import type {
    SortableAnnounceContext,
    SortableItem,
    SortableListProps,
    SortableReorderDetail,
    SortableSlotProps,
  } from './types';

  const props = withDefaults(defineProps<SortableListProps<T>>(), {
    items: undefined,
    modelValue: undefined,
    itemKey: 'id',
    itemText: undefined,
    disabled: false,
    hideDisabled: false,
    selected: undefined,
    hideMoves: false,
    arrowKeys: false,
    ariaLabel: undefined,
    moveUpLabel: 'Move up',
    moveDownLabel: 'Move down',
    handleLabel: 'Drag to reorder',
    announce: (c: SortableAnnounceContext) =>
      `${c.text}, moved to position ${c.position} of ${c.total}`,
  });

  const emit = defineEmits<{
    'update:modelValue': [items: T[]];
    reorder: [detail: SortableReorderDetail<T>];
  }>();

  defineSlots<{
    /** The row's content. Default: the item's name */
    item?: (props: SortableSlotProps<T>) => unknown;
    /** Trailing controls of a row, e.g. a GTOverflowMenu */
    actions?: (props: SortableSlotProps<T>) => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-sortable-list`);

  const source = computed(() => props.modelValue ?? props.items ?? []);
  const order = ref<T[]>([...source.value]) as { value: T[] };
  watch(source, items => (order.value = [...items]));

  const message = ref('');
  const rootRef = ref<HTMLElement | null>(null);

  const keyOf = (item: T) => item[props.itemKey] as PropertyKey;
  const isSelected = (item: T) =>
    props.selected !== undefined && keyOf(item) === props.selected;

  function textOf(item: T): string {
    if (props.itemText) return props.itemText(item);
    return String(item.label ?? item.name ?? keyOf(item));
  }

  const controls = computed(() => !(props.disabled && props.hideDisabled));

  const { shown, drag, isDragging, textId, rowRef, move, grip, up, down } =
    useReorder<T>({
      items: () => order.value,
      keyOf,
      textOf,
      root: rootRef,
      disabled: () => props.disabled,
      hideMoves: () => props.hideMoves,
      arrowKeys: () => props.arrowKeys,
      labels: () => ({
        handle: props.handleLabel,
        up: props.moveUpLabel,
        down: props.moveDownLabel,
      }),
      block: () => base.value,
      onMove: move => {
        order.value = move.items;
        emit('update:modelValue', move.items);
        emit('reorder', move);
      },
      announce: async moved => {
        // Cleared first, so the same text twice is read twice.
        message.value = '';
        await nextTick();
        message.value = props.announce(moved);
      },
    });

  // Gone at once. Vue would keep a removed row for a moment, so that two sets
  // of items showed together when one replaced the other.
  function onLeave(_: Element, done: () => void) {
    done();
  }

  defineExpose({
    /**
     * Move the row at index `from` to index `to`, e.g. from a menu in the row.
     * Emits, reads out and keeps focus as a move with the row's own controls.
     */
    move: (from: number, to: number) => move(from, to),
  });
</script>

<template>
  <div
    ref="rootRef"
    :class="[
      base,
      {
        [`${base}--disabled`]: disabled,
        [`${base}--dragging`]: !!drag,
      },
    ]"
  >
    <TransitionGroup
      tag="ul"
      :class="`${base}__list`"
      role="list"
      :aria-label="ariaLabel"
      :move-class="`${base}__item--move`"
      @leave="onLeave"
    >
      <li
        v-for="(item, index) in shown"
        :key="keyOf(item)"
        :ref="rowRef(keyOf(item))"
        :class="[
          `${base}__item`,
          {
            [`${base}__item--selected`]: isSelected(item),
            [`${base}__item--dragging`]: isDragging(item),
          },
        ]"
        :aria-current="isSelected(item) || undefined"
      >
        <template v-if="controls">
          <button v-bind="grip(index)">
            <GTIcon :icon="icons.grip" size="sm" />
          </button>
          <span :id="textId(index)" hidden>{{ textOf(item) }}</span>
        </template>
        <div :class="`${base}__content`">
          <slot
            name="item"
            :item="item"
            :index="index"
            :selected="isSelected(item)"
            >{{ textOf(item) }}</slot
          >
        </div>
        <div v-if="controls && !hideMoves" :class="`${base}__moves`">
          <button v-bind="up(index)">
            <GTIcon :icon="icons.up" size="sm" />
          </button>
          <button v-bind="down(index)">
            <GTIcon :icon="icons.down" size="sm" />
          </button>
        </div>
        <div v-if="$slots.actions" :class="`${base}__actions`">
          <slot
            name="actions"
            :item="item"
            :index="index"
            :selected="isSelected(item)"
          />
        </div>
      </li>
    </TransitionGroup>
    <div class="sr-only" aria-live="polite" aria-atomic="true">
      {{ message }}
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-sortable-list {
    position: relative;

    &__list {
      @include tokens.unstyled-list($reset-items: true);

      margin: 0;
      border: tokens.border-width('thin') solid tokens.color('border-light');
      border-radius: tokens.radius('md');
    }

    &__item {
      display: flex;
      align-items: center;
      gap: tokens.space('xs');
      min-height: 3rem;
      padding: tokens.space('xs') tokens.space('sm') tokens.space('xs')
        tokens.space('xs');
      color: tokens.color('text');
      background: tokens.color('surface');

      & + & {
        border-top: tokens.border-width('thin') solid
          tokens.color('border-light');
      }

      &:first-child {
        border-top-left-radius: inherit;
        border-top-right-radius: inherit;
      }

      &:last-child {
        border-bottom-left-radius: inherit;
        border-bottom-right-radius: inherit;
      }

      &--selected {
        background: color-mix(
          in srgb,
          tokens.color('primary') 12%,
          tokens.color('surface')
        );
        box-shadow: inset 3px 0 0 tokens.color('primary');
      }

      &--dragging {
        position: relative;
        z-index: 1;
        background: tokens.color('surface-raised');
        box-shadow: tokens.shadow('lg');
      }

      &--move {
        transition: transform tokens.duration('fast') tokens.ease('ease-out');
      }
    }

    &__content {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;

      // No grip before it.
      &:first-child {
        padding-inline-start: tokens.space('xs');
      }
    }

    &__moves,
    &__actions {
      display: flex;
      flex-shrink: 0;
      align-items: center;
    }

    &__handle,
    &__up,
    &__down {
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      padding: 0;
      color: tokens.color('text-secondary');
      background: transparent;
      border: 0;
      border-radius: tokens.radius('sm');
      cursor: pointer;

      &:hover:not(:disabled) {
        color: tokens.color('text');
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }

      &:disabled {
        color: tokens.color('text-tertiary');
        cursor: default;
      }
    }

    // The grip takes touch drags itself instead of scrolling the page.
    &__handle {
      cursor: grab;
      touch-action: none;
      user-select: none;
    }

    &--dragging,
    &--dragging &__handle {
      cursor: grabbing;
    }

    &--disabled &__handle:disabled {
      cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
      &__item--move {
        transition: none;
      }
    }
  }
</style>
