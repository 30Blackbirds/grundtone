<script setup lang="ts">
  import { computed, nextTick, onMounted, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { getFocusable } from '@grundtone/utils';
  import { placeInWindow, useTopLayer } from '../../composables/topLayer';
  import { useOutsideClick } from '../../composables/useOutsideClick';
  import type {
    PopoverProps,
    PopoverSlotProps,
    PopoverTriggerSlotProps,
  } from './types';

  const props = withDefaults(defineProps<PopoverProps>(), {
    // Explicit undefined: an absent boolean prop would otherwise be `false`,
    // and "not controlled" could not be told from "closed".
    open: undefined,
    label: undefined,
    panelLabel: undefined,
    disabled: false,
    variant: 'outlined',
    size: 'md',
    triggerClass: undefined,
    position: 'bottom',
    align: 'left',
    initialFocus: undefined,
  });

  const emit = defineEmits<{ 'update:open': [open: boolean] }>();

  defineSlots<{
    /** What the trigger shows; the trigger stays the button */
    trigger?: (props: PopoverTriggerSlotProps) => unknown;
    /** What the panel holds */
    default?: (props: PopoverSlotProps) => unknown;
  }>();

  // Attributes belong to the trigger, not to the frame.
  defineOptions({ inheritAttrs: false });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-popover`);
  const panelId = `popover-${useId()}`;
  const triggerId = `${panelId}-trigger`;

  const buttonClass = computed(() => {
    const btn = `${p.value}-btn`;
    return [btn, `${btn}--${props.variant}`, `${btn}--${props.size}`];
  });

  const localOpen = ref(false);
  const isOpen = computed(
    () => !props.disabled && (props.open ?? localOpen.value),
  );
  const frameRef = ref<HTMLElement | null>(null);
  const triggerRef = ref<HTMLElement | null>(null);
  const panelRef = ref<HTMLElement | null>(null);
  const panelStyle = ref<Record<string, string>>({});

  function setOpen(open: boolean) {
    localOpen.value = open;
    emit('update:open', open);
  }

  function close(restoreFocus = true) {
    setOpen(false);
    if (restoreFocus) triggerRef.value?.focus({ preventScroll: true });
  }

  /** From the trigger, and to the edge of the window, in px. */
  const GAP = 4;
  const EDGE = 8;

  function place() {
    if (!panelRef.value || !triggerRef.value) return;
    panelStyle.value = placeInWindow(
      panelRef.value,
      triggerRef.value.getBoundingClientRect(),
      {
        align: props.align,
        gap: GAP,
        edge: EDGE,
        prefersAbove: props.position === 'top',
      },
    );
  }

  const topLayer = useTopLayer({
    anchor: triggerRef,
    panel: panelRef,
    onMove: place,
    onLost: () => close(panelRef.value?.contains(document.activeElement)),
  });

  const outsideClick = useOutsideClick(() => [frameRef.value], close);

  function focusPanel() {
    const panel = panelRef.value;
    if (!panel) return;
    const asked = props.initialFocus
      ? panel.querySelector<HTMLElement>(props.initialFocus)
      : null;
    (asked ?? getFocusable(panel)[0] ?? panel).focus({ preventScroll: true });
  }

  async function onOpened() {
    outsideClick.listen();
    await nextTick();
    if (!panelRef.value) return;
    // Without a top layer it lies over what is around it, and still follows.
    if (!topLayer.lift()) topLayer.startFollowing();
    place();
    // In its place first: what takes focus is scrolled to.
    await nextTick();
    focusPanel();
  }

  function onClosed() {
    // Closed by `disabled`: it does not open again on its own.
    if (props.disabled) setOpen(false);
    topLayer.land();
    outsideClick.stop();
    // Closed by the parent while focus is inside, which is about to go away.
    if (panelRef.value?.contains(document.activeElement))
      triggerRef.value?.focus({ preventScroll: true });
    panelStyle.value = {};
  }

  // Runs before the DOM update, so onClosed still sees the panel.
  watch(isOpen, open => void (open ? onOpened() : onClosed()));
  onMounted(() => {
    if (isOpen.value) void onOpened();
  });

  // What it holds can grow, e.g. when a list has loaded.
  watch(
    panelRef,
    (panel, _, onCleanup) => {
      if (!panel || typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(place);
      observer.observe(panel);
      onCleanup(() => observer.disconnect());
    },
    { flush: 'post' },
  );

  function onKeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !isOpen.value) return;
    // A modal or drawer around it must not close on the same press.
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  /** Tab past the last control leaves the panel, which then closes. */
  function onFocusout(event: FocusEvent) {
    const next = event.relatedTarget as Node | null;
    const frame = frameRef.value;
    if (!isOpen.value || !next || !frame || frame.contains(next)) return;
    // Safari does not focus a button one clicks, but what is around it, such
    // as a modal. The click on the trigger then closes the panel.
    if (!next.contains(frame)) close(false);
  }
</script>

<template>
  <div ref="frameRef" :class="base" @keydown="onKeydown" @focusout="onFocusout">
    <button
      :id="triggerId"
      type="button"
      v-bind="$attrs"
      ref="triggerRef"
      :class="triggerClass ?? buttonClass"
      :disabled="disabled"
      aria-haspopup="dialog"
      :aria-expanded="isOpen"
      :aria-controls="isOpen ? panelId : undefined"
      @click="setOpen(!isOpen)"
    >
      <slot name="trigger" :open="isOpen">{{ label }}</slot>
    </button>

    <div
      v-if="isOpen"
      :id="panelId"
      ref="panelRef"
      :class="`${base}__panel`"
      :style="panelStyle"
      role="dialog"
      :aria-label="panelLabel"
      :aria-labelledby="
        panelLabel ? undefined : (($attrs.id as string) ?? triggerId)
      "
      tabindex="-1"
    >
      <slot :close="() => close()" />
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-popover {
    display: inline-block;

    &__panel {
      position: fixed;
      box-sizing: border-box;
      width: max-content;
      min-width: 10rem;
      max-width: min(var(--gt-popover-width, 20rem), calc(100vw - 1rem));
      padding: var(--gt-popover-padding, #{tokens.space('md')});
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
      box-shadow: tokens.shadow('lg');
      color: tokens.color('text');
      font-size: tokens.font-size('sm');
      text-align: start;
      white-space: normal;
      z-index: tokens.z-index('dropdown');

      // Holds focus when there is no control in it.
      &:focus {
        outline: none;
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }
    }
  }
</style>
