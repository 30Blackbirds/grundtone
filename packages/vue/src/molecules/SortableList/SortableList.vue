<script setup lang="ts" generic="T extends SortableItem">
  import { computed, nextTick, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import { sortableGlyphs as icons } from './glyphs';
  import { dropIndex, moveItem } from './reorder';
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
    selected: undefined,
    hideMoves: false,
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
  const uid = `sortable-${useId()}`;

  const source = computed(() => props.modelValue ?? props.items ?? []);
  const order = ref<T[]>([...source.value]) as { value: T[] };
  watch(source, items => (order.value = [...items]));

  type Control = 'handle' | 'up' | 'down';
  type Drag = { key: unknown; from: number; pointerId: number };
  const drag = ref<Drag | null>(null);
  /** The order while a row is dragged, not yet committed. */
  const preview = ref<T[] | null>(null) as { value: T[] | null };
  const shown = computed(() => preview.value ?? order.value);
  const message = ref('');

  const rootRef = ref<HTMLElement | null>(null);
  const rows = new Map<unknown, HTMLElement>();

  const keyOf = (item: T) => item[props.itemKey] as PropertyKey;
  const isSelected = (item: T) =>
    props.selected !== undefined && keyOf(item) === props.selected;
  const textId = (index: number) => `${uid}-text-${index}`;

  function textOf(item: T): string {
    if (props.itemText) return props.itemText(item);
    return String(item.label ?? item.name ?? keyOf(item));
  }

  /** Function ref that keeps `rows` in step with the rendered rows. */
  const rowRef = (key: unknown) => (el: unknown) => {
    if (el instanceof HTMLElement) rows.set(key, el);
    else rows.delete(key);
  };

  async function announce(item: T, position: number) {
    // Cleared first, so the same text twice is read twice.
    message.value = '';
    await nextTick();
    message.value = props.announce({
      item,
      text: textOf(item),
      position,
      total: order.value.length,
    });
  }

  /** Moving a row moves its element, which drops focus: put it back. */
  async function refocus(key: unknown, control: Control) {
    await nextTick();
    const row = rows.get(key);
    const wanted = row?.querySelector<HTMLButtonElement>(
      `.${base.value}__${control}`,
    );
    const target = wanted && !wanted.disabled ? wanted : null;
    (
      target ?? row?.querySelector<HTMLElement>(`.${base.value}__handle`)
    )?.focus();
  }

  function commit(next: T[], from: number, to: number, control: Control) {
    const item = next[to]!;
    order.value = next;
    emit('update:modelValue', next);
    emit('reorder', { from, to, item, items: next });
    void announce(item, to + 1);
    void refocus(keyOf(item), control);
  }

  function move(index: number, delta: -1 | 1, control: Control) {
    const to = index + delta;
    if (props.disabled || to < 0 || to >= order.value.length) return;
    commit(moveItem(order.value, index, to), index, to, control);
  }

  function onHandleKeydown(e: KeyboardEvent, index: number) {
    if (e.key === 'Escape' && drag.value) {
      e.preventDefault();
      endDrag(false);
      return;
    }
    if (!e.altKey) return;
    const delta = { ArrowUp: -1, ArrowDown: 1 }[e.key] as -1 | 1 | undefined;
    if (!delta) return;
    e.preventDefault();
    move(index, delta, 'handle');
  }

  // ── Pointer drag (mouse, touch, pen) ─────────────────────────────────────
  // The grip captures the pointer, so its moves arrive even off the row. The
  // rows are measured by offsetTop, which the move animation's transforms
  // leave alone.

  function onPointerdown(e: PointerEvent, index: number) {
    if (props.disabled || drag.value || e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    drag.value = {
      key: keyOf(order.value[index]!),
      from: index,
      pointerId: e.pointerId,
    };
  }

  function onPointermove(e: PointerEvent) {
    const d = drag.value;
    if (!d || e.pointerId !== d.pointerId || !rootRef.value) return;
    const list = shown.value;
    const current = list.findIndex(item => keyOf(item) === d.key);
    const rects = list.map(item => {
      const el = rows.get(keyOf(item));
      return { top: el?.offsetTop ?? 0, height: el?.offsetHeight ?? 0 };
    });
    const y = e.clientY - rootRef.value.getBoundingClientRect().top;
    const to = dropIndex(y, rects, current);
    if (to !== current) preview.value = moveItem(list, current, to);
  }

  function endDrag(keep: boolean) {
    const d = drag.value;
    const next = preview.value;
    drag.value = null;
    preview.value = null;
    if (!d || !keep || !next) return;
    const to = next.findIndex(item => keyOf(item) === d.key);
    if (to !== d.from) commit(next, d.from, to, 'handle');
  }

  function onPointerup(e: PointerEvent) {
    if (drag.value?.pointerId === e.pointerId) endDrag(true);
  }

  function onPointercancel(e: PointerEvent) {
    if (drag.value?.pointerId === e.pointerId) endDrag(false);
  }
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
    >
      <li
        v-for="(item, index) in shown"
        :key="keyOf(item)"
        :ref="rowRef(keyOf(item))"
        :class="[
          `${base}__item`,
          {
            [`${base}__item--selected`]: isSelected(item),
            [`${base}__item--dragging`]: drag?.key === keyOf(item),
          },
        ]"
        :aria-current="isSelected(item) || undefined"
      >
        <button
          type="button"
          :class="`${base}__handle`"
          :aria-label="handleLabel"
          :aria-describedby="textId(index)"
          :aria-keyshortcuts="
            hideMoves ? 'Alt+ArrowUp Alt+ArrowDown' : undefined
          "
          :disabled="disabled"
          @pointerdown="onPointerdown($event, index)"
          @pointermove="onPointermove"
          @pointerup="onPointerup"
          @pointercancel="onPointercancel"
          @lostpointercapture="onPointercancel"
          @keydown="onHandleKeydown($event, index)"
        >
          <GTIcon :icon="icons.grip" size="sm" />
        </button>
        <span :id="textId(index)" hidden>{{ textOf(item) }}</span>
        <div :class="`${base}__content`">
          <slot
            name="item"
            :item="item"
            :index="index"
            :selected="isSelected(item)"
            >{{ textOf(item) }}</slot
          >
        </div>
        <div v-if="!hideMoves" :class="`${base}__moves`">
          <button
            type="button"
            :class="`${base}__up`"
            :aria-label="moveUpLabel"
            :aria-describedby="textId(index)"
            :disabled="disabled || index === 0"
            @click="move(index, -1, 'up')"
          >
            <GTIcon :icon="icons.up" size="sm" />
          </button>
          <button
            type="button"
            :class="`${base}__down`"
            :aria-label="moveDownLabel"
            :aria-describedby="textId(index)"
            :disabled="disabled || index === shown.length - 1"
            @click="move(index, 1, 'down')"
          >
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
