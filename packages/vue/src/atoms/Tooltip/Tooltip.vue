<script setup lang="ts">
  import { computed, nextTick, onBeforeUnmount, ref, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { TooltipPosition, TooltipProps } from './types';

  const props = withDefaults(defineProps<TooltipProps>(), {
    position: 'top',
    trigger: 'click',
    delay: 300,
    decorative: false,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-tooltip`);
  const tooltipId = `tooltip-${useId()}`;

  /** Least room between the tooltip and the edge of the window, in px. */
  const EDGE = 8;

  const visible = ref(false);
  const actualPosition = ref<TooltipPosition>(props.position);
  const triggerRef = ref<HTMLElement | null>(null);
  const tooltipRef = ref<HTMLElement | null>(null);
  let hoverTimeout: ReturnType<typeof setTimeout> | null = null;

  function computePosition() {
    if (!triggerRef.value) return;
    const rect = triggerRef.value.getBoundingClientRect();
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;

    if (props.position === 'top' && spaceAbove < 80) {
      actualPosition.value = 'bottom';
    } else if (props.position === 'bottom' && spaceBelow < 80) {
      actualPosition.value = 'top';
    } else {
      actualPosition.value = props.position;
    }
  }

  const OPPOSITE = { left: 'right', right: 'left' } as const;
  const isSide = (position: TooltipPosition): position is 'left' | 'right' =>
    position === 'left' || position === 'right';

  /** The asked side, else the other, else above or below, by width in px. */
  function sideWithRoom(side: 'left' | 'right', width: number) {
    const rect = triggerRef.value!.getBoundingClientRect();
    const room = {
      left: rect.left,
      right: document.documentElement.clientWidth - rect.right,
    };
    const needed = width + 2 * EDGE;
    if (room[side] >= needed) return side;
    if (room[OPPOSITE[side]] >= needed) return OPPOSITE[side];
    return rect.top < 80 ? 'bottom' : 'top';
  }

  /** How far the tooltip moves along its side to stay in the window, in px. */
  const shift = ref(0);

  async function keepInside() {
    shift.value = 0;
    await nextTick();
    let rect = tooltipRef.value?.getBoundingClientRect();
    if (!rect?.width) return;
    if (isSide(props.position)) {
      actualPosition.value = sideWithRoom(props.position, rect.width);
      await nextTick();
      rect = tooltipRef.value?.getBoundingClientRect();
      if (!rect) return;
    }
    const { clientWidth, clientHeight } = document.documentElement;
    const [from, to, size] = isSide(actualPosition.value)
      ? [rect.top, rect.bottom, clientHeight]
      : [rect.left, rect.right, clientWidth];
    shift.value = Math.max(EDGE - from, 0) || Math.min(size - EDGE - to, 0);
  }

  function show() {
    computePosition();
    visible.value = true;
    void keepInside();
    if (props.trigger === 'click') {
      nextTick(() => {
        document.addEventListener('click', onOutsideClick);
      });
    }
  }

  function hide() {
    visible.value = false;
    document.removeEventListener('click', onOutsideClick);
  }

  function toggle() {
    if (visible.value) hide();
    else show();
  }

  function onOutsideClick(e: Event) {
    const target = e.target as HTMLElement;
    if (
      triggerRef.value?.contains(target) ||
      tooltipRef.value?.contains(target)
    )
      return;
    hide();
  }

  function onKeydown(e: Event) {
    if ((e as { key?: string }).key !== 'Escape' || !visible.value) return;
    // Closes the tooltip only, not a modal around it.
    e.stopPropagation();
    hide();
  }

  // Hover handlers
  function onMouseEnter() {
    if (props.trigger !== 'hover') return;
    hoverTimeout = setTimeout(show, props.delay);
  }

  function onMouseLeave() {
    if (props.trigger !== 'hover') return;
    if (hoverTimeout) clearTimeout(hoverTimeout);
    hide();
  }

  function onFocusIn() {
    if (props.trigger !== 'hover') return;
    show();
  }

  function onFocusOut() {
    if (props.trigger !== 'hover') return;
    hide();
  }

  onBeforeUnmount(() => {
    document.removeEventListener('click', onOutsideClick);
    if (hoverTimeout) clearTimeout(hoverTimeout);
  });
</script>

<template>
  <span
    ref="triggerRef"
    :class="`${base}-trigger`"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown="onKeydown"
  >
    <slot />

    <button
      v-if="trigger === 'click'"
      type="button"
      :class="`${base}-trigger__icon`"
      :aria-expanded="visible"
      :aria-controls="tooltipId"
      @click.stop="toggle"
    >
      ?
    </button>

    <div
      v-if="visible"
      :id="tooltipId"
      :key="actualPosition"
      ref="tooltipRef"
      :class="[base, `${base}--${actualPosition}`, `${base}--visible`]"
      :style="{ '--gt-tooltip-shift': `${shift}px` }"
      :role="decorative ? undefined : 'tooltip'"
      :aria-hidden="decorative || undefined"
    >
      <span :class="`${base}__arrow`" />
      {{ content }}
    </div>
  </span>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-tooltip-trigger {
    position: relative;
    display: inline-flex;
    align-items: center;

    &__icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.25rem;
      height: 1.25rem;
      border-radius: tokens.radius('full');
      border: 1px solid tokens.color('border-medium');
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('semibold');
      cursor: pointer;
      background: none;
      line-height: 1;
      margin-left: tokens.space('xs');

      &:hover {
        color: tokens.color('text');
        border-color: tokens.color('text');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }
  }

  .#{$prefix}-tooltip {
    position: absolute;
    z-index: tokens.z-index('tooltip');
    // Not the width of the trigger, which can be a single icon.
    width: max-content;
    max-width: 250px;
    padding: tokens.space('xs') tokens.space('sm');
    background: tokens.color('text');
    color: tokens.color('background');
    font-size: tokens.font-size('xs');
    line-height: tokens.line-height('normal');
    border-radius: tokens.radius('md');
    box-shadow: tokens.shadow('lg');
    pointer-events: none;
    white-space: normal;
    word-wrap: break-word;
    opacity: 0;
    transform: scale(0.95);
    transition:
      opacity tokens.duration('fast') tokens.ease('ease-out'),
      transform tokens.duration('fast') tokens.ease('ease-out');

    &--visible {
      opacity: 1;
      transform: scale(1);
    }

    &__arrow {
      position: absolute;
      width: 0.5rem;
      height: 0.5rem;
      background: tokens.color('text');
      transform: rotate(45deg);
    }

    &--top {
      bottom: calc(100% + 0.5rem);
      left: calc(50% + var(--gt-tooltip-shift, 0px));
      transform-origin: bottom center;
      transform: translateX(-50%) scale(0.95);

      &.#{$prefix}-tooltip--visible {
        transform: translateX(-50%) scale(1);
      }

      .#{$prefix}-tooltip__arrow {
        bottom: -0.25rem;
        left: calc(50% - var(--gt-tooltip-shift, 0px));
        transform: translateX(-50%) rotate(45deg);
      }
    }

    &--bottom {
      top: calc(100% + 0.5rem);
      left: calc(50% + var(--gt-tooltip-shift, 0px));
      transform-origin: top center;
      transform: translateX(-50%) scale(0.95);

      &.#{$prefix}-tooltip--visible {
        transform: translateX(-50%) scale(1);
      }

      .#{$prefix}-tooltip__arrow {
        top: -0.25rem;
        left: calc(50% - var(--gt-tooltip-shift, 0px));
        transform: translateX(-50%) rotate(45deg);
      }
    }

    &--left,
    &--right {
      top: calc(50% + var(--gt-tooltip-shift, 0px));
      transform: translateY(-50%) scale(0.95);

      &.#{$prefix}-tooltip--visible {
        transform: translateY(-50%) scale(1);
      }

      .#{$prefix}-tooltip__arrow {
        top: calc(50% - var(--gt-tooltip-shift, 0px));
        transform: translateY(-50%) rotate(45deg);
      }
    }

    &--left {
      right: calc(100% + 0.5rem);
      transform-origin: center right;

      .#{$prefix}-tooltip__arrow {
        right: -0.25rem;
      }
    }

    &--right {
      left: calc(100% + 0.5rem);
      transform-origin: center left;

      .#{$prefix}-tooltip__arrow {
        left: -0.25rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }
</style>
