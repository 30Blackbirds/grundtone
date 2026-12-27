<script setup lang="ts">
  import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { paneBounds, readSplit, writeSplit } from './split-pane';
  import type { SplitPaneProps, SplitPaneUnit } from './types';

  const props = withDefaults(defineProps<SplitPaneProps>(), {
    orientation: 'horizontal',
    size: undefined,
    defaultSize: 50,
    unit: '%',
    min: undefined,
    max: undefined,
    endMin: undefined,
    endMax: undefined,
    step: undefined,
    collapsible: false,
    collapsed: undefined,
    persistKey: undefined,
    stackBelow: undefined,
    label: 'Resize panes',
    valueText: (size: number, unit: SplitPaneUnit) =>
      unit === '%' ? `${size}%` : `${size} px`,
    collapsedText: 'Collapsed',
  });

  const emit = defineEmits<{
    'update:size': [size: number];
    'update:collapsed': [collapsed: boolean];
  }>();

  defineSlots<{
    /** First pane: left, or top when vertical */
    start?: () => unknown;
    /** Second pane: right, or bottom when vertical */
    end?: () => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-split-pane`);
  const startId = `split-pane-${useId()}`;
  const rootRef = ref<HTMLElement | null>(null);

  const horizontal = computed(() => props.orientation === 'horizontal');

  // ── Container size, for px limits and stacking ───────────────────────────
  const rootWidth = ref(0);
  const rootLength = ref(0);
  let observer: ResizeObserver | undefined;

  function measure() {
    const rect = rootRef.value?.getBoundingClientRect();
    if (!rect) return;
    rootWidth.value = rect.width;
    rootLength.value = horizontal.value ? rect.width : rect.height;
  }

  const stacked = computed(
    () =>
      props.stackBelow !== undefined &&
      rootWidth.value > 0 &&
      rootWidth.value < props.stackBelow,
  );

  // ── Size and collapsed state: v-model, or kept here ──────────────────────
  const bounds = computed(() =>
    paneBounds({
      total: props.unit === '%' ? 100 : rootLength.value,
      min: props.min,
      max: props.max,
      endMin: props.endMin,
      endMax: props.endMax,
    }),
  );
  const clamp = (v: number) =>
    Math.min(bounds.value.hi, Math.max(bounds.value.lo, v));
  const round = (v: number) =>
    props.unit === '%' ? Math.round(v * 10) / 10 : Math.round(v);

  const localSize = ref(props.defaultSize);
  const localCollapsed = ref(false);
  const size = computed(() => clamp(props.size ?? localSize.value));
  const isCollapsed = computed(
    () => props.collapsible && (props.collapsed ?? localCollapsed.value),
  );
  const stepSize = computed(() => props.step ?? (props.unit === '%' ? 5 : 20));

  function setSize(v: number) {
    const next = round(clamp(v));
    const changed = next !== size.value;
    localSize.value = next;
    if (changed) emit('update:size', next);
  }

  function setCollapsed(c: boolean) {
    if (c === isCollapsed.value || (c && !props.collapsible)) return;
    localCollapsed.value = c;
    emit('update:collapsed', c);
  }

  // ── Keyboard and pointer ──────────────────────────────────────────────────
  function onKeydown(e: KeyboardEvent) {
    // Alt+Left and the like belong to the browser.
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const from = isCollapsed.value ? bounds.value.lo : size.value;
    let next: number | undefined;
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        next = from - stepSize.value;
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        next = from + stepSize.value;
        break;
      case 'Home':
        next = bounds.value.lo;
        break;
      case 'End':
        next = bounds.value.hi;
        break;
      case 'Enter':
        if (!props.collapsible) return;
        e.preventDefault();
        setCollapsed(!isCollapsed.value);
        return;
      default:
        return;
    }
    e.preventDefault();
    if (!Number.isFinite(next)) return;
    setCollapsed(false);
    setSize(next);
  }

  const dragging = ref(false);

  function sizeAt(e: PointerEvent) {
    const rect = rootRef.value!.getBoundingClientRect();
    const length = horizontal.value ? rect.width : rect.height;
    const offset = horizontal.value
      ? e.clientX - rect.left
      : e.clientY - rect.top;
    if (props.unit === 'px') return offset;
    return length > 0 ? (offset / length) * 100 : size.value;
  }

  function onPointerdown(e: PointerEvent) {
    if (e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    measure();
    dragging.value = true;
  }

  function onPointermove(e: PointerEvent) {
    if (!dragging.value) return;
    setCollapsed(false);
    setSize(sizeAt(e));
  }

  function onPointerup(e: PointerEvent) {
    if (!dragging.value) return;
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    dragging.value = false;
  }

  function reset() {
    setCollapsed(false);
    setSize(props.defaultSize);
  }

  // ── Persistence (browser only, after mount, so SSR markup matches) ────────
  const mounted = ref(false);
  watch(
    () => [size.value, isCollapsed.value, dragging.value] as const,
    ([s, collapsed, drag]) => {
      if (!mounted.value || drag || !props.persistKey) return;
      writeSplit(props.persistKey, { size: s, collapsed });
    },
  );

  onMounted(() => {
    measure();
    if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
      observer = new ResizeObserver(measure);
      observer.observe(rootRef.value);
    }
    const stored = props.persistKey ? readSplit(props.persistKey) : null;
    if (stored) {
      setSize(stored.size);
      setCollapsed(stored.collapsed);
    }
    mounted.value = true;
  });

  onBeforeUnmount(() => observer?.disconnect());

  const startStyle = computed(() => ({
    '--gt-split-pane-size': `${size.value}${props.unit}`,
  }));
</script>

<template>
  <div
    ref="rootRef"
    :class="[
      base,
      `${base}--${orientation}`,
      {
        [`${base}--stacked`]: stacked,
        [`${base}--dragging`]: dragging,
        [`${base}--collapsed`]: isCollapsed,
      },
    ]"
  >
    <div
      :id="startId"
      :class="[`${base}__pane`, `${base}__pane--start`]"
      :style="stacked ? undefined : startStyle"
      :hidden="isCollapsed && !stacked"
    >
      <slot name="start" />
    </div>
    <div
      v-if="!stacked"
      role="separator"
      tabindex="0"
      :class="`${base}__divider`"
      :aria-orientation="horizontal ? 'vertical' : 'horizontal'"
      :aria-controls="startId"
      :aria-label="label"
      :aria-valuenow="isCollapsed ? 0 : size"
      :aria-valuemin="collapsible ? 0 : bounds.lo"
      :aria-valuemax="Number.isFinite(bounds.hi) ? bounds.hi : undefined"
      :aria-valuetext="isCollapsed ? collapsedText : valueText(size, unit)"
      @keydown="onKeydown"
      @pointerdown="onPointerdown"
      @pointermove="onPointermove"
      @pointerup="onPointerup"
      @pointercancel="onPointerup"
      @lostpointercapture="dragging = false"
      @dblclick="reset"
    />
    <div :class="[`${base}__pane`, `${base}__pane--end`]">
      <slot name="end" />
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-split-pane {
    --gt-split-pane-divider: 0.5rem;

    display: flex;
    min-width: 0;
    max-width: 100%;
    min-height: 0;

    &--vertical {
      flex-direction: column;
    }

    &__pane {
      // Holds absolute content, such as labels for screen readers: loose, it is
      // placed against the page and makes that scroll too.
      position: relative;
      min-width: 0;
      min-height: 0;
      overflow: auto;

      &[hidden] {
        display: none;
      }

      &--start {
        flex: 0 0 var(--gt-split-pane-size, 50%);
      }

      &--end {
        flex: 1 1 0;
      }
    }

    @media (prefers-reduced-motion: no-preference) {
      &:not(&--dragging) &__pane--start {
        transition: flex-basis tokens.duration('fast') tokens.ease('ease');
      }
    }

    &__divider {
      position: relative;
      z-index: 1; // its focus ring stays above the panes
      flex: 0 0 var(--gt-split-pane-divider);
      touch-action: none;
      cursor: col-resize;

      // The visible line; the element is a wider target around it.
      &::before {
        content: '';
        position: absolute;
        inset-block: 0;
        inset-inline-start: 50%;
        width: 1px;
        background: tokens.color('border-strong');
        transform: translateX(-50%);
      }

      &:hover::before,
      .#{$prefix}-split-pane--dragging > &::before {
        width: 3px;
        background: tokens.color('primary');
      }

      &:focus-visible {
        @include tokens.focus;
      }
    }

    &--vertical > &__divider {
      cursor: row-resize;

      &::before {
        inset-block: auto;
        inset-inline: 0;
        top: 50%;
        width: auto;
        height: 1px;
        transform: translateY(-50%);
      }

      &:hover::before {
        width: auto;
        height: 3px;
      }
    }

    &--vertical.#{$prefix}-split-pane--dragging > &__divider::before {
      width: auto;
      height: 3px;
    }

    &--dragging {
      user-select: none;
    }

    // Stacked panes share the container's height; with a height of auto they
    // simply flow.
    &--stacked {
      flex-direction: column;

      > .#{$prefix}-split-pane__pane {
        flex: 1 1 auto;
      }
    }
  }
</style>
