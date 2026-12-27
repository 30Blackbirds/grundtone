<script setup lang="ts">
  import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import Toast from './Toast.vue';
  import type { ToastContainerProps, ToastItem } from './types';
  import { toastState } from '../../composables/useToast';

  const props = withDefaults(defineProps<ToastContainerProps>(), {
    position: 'bottom-center',
    visibleToasts: 3,
    richColors: false,
    expand: false,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-toast-container`);

  const isHovered = ref(false);

  const isExpanded = computed(() => props.expand || isHovered.value);

  const visibleItems = computed(() => {
    if (isExpanded.value) return toastState.toasts;
    return toastState.toasts.slice(0, props.visibleToasts);
  });

  function dismiss(id: string) {
    const idx = toastState.toasts.findIndex(t => t.id === id);
    if (idx >= 0) toastState.toasts.splice(idx, 1);
  }

  // A toast that goes away with focus in it hands focus back to where it came
  // from, so that the keyboard is not left on the body, outside an open dialog.
  const containerRef = ref<HTMLElement | null>(null);
  let cameFrom: HTMLElement | null = null;

  function onFocusin(e: FocusEvent) {
    const from = e.relatedTarget as HTMLElement | null;
    if (!containerRef.value?.contains(from)) cameFrom = from;
  }

  // Runs before the DOM update, while the toast is still there.
  watch(
    () => toastState.toasts.length,
    async () => {
      if (!containerRef.value?.contains(document.activeElement)) return;
      await nextTick();
      const active = document.activeElement;
      if (!active || active === document.body) cameFrom?.focus();
    },
  );

  // A dialog on a phone keeps clear of the toasts (Modal.vue, Drawer.vue), so
  // they have to know how high the toasts are, and at which end of the screen.
  const root = () => document.documentElement.style;
  let observer: ResizeObserver | undefined;

  function giveRoomBack() {
    observer?.disconnect();
    observer = undefined;
    root().removeProperty('--gt-toast-room-top');
    root().removeProperty('--gt-toast-room-bottom');
  }

  watch(
    [containerRef, () => props.position],
    ([container, position]) => {
      giveRoomBack();
      if (!container || typeof ResizeObserver === 'undefined') return;
      const end = position.startsWith('top') ? 'top' : 'bottom';
      observer = new ResizeObserver(() =>
        root().setProperty(
          `--gt-toast-room-${end}`,
          `${container.offsetHeight}px`,
        ),
      );
      observer.observe(container);
    },
    { flush: 'post' },
  );
  onBeforeUnmount(giveRoomBack);

  // Gone first, so that an action can show a toast of its own, or fail.
  function act({ id, action }: ToastItem) {
    dismiss(id);
    action?.onClick();
  }
</script>

<template>
  <Teleport to="body">
    <div
      v-if="toastState.toasts.length > 0"
      ref="containerRef"
      :class="[
        base,
        `${base}--${position}`,
        { [`${base}--expanded`]: isExpanded },
      ]"
      @focusin="onFocusin"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <Toast
        v-for="(item, i) in visibleItems"
        :key="item.id"
        :variant="item.variant"
        :message="item.message"
        :description="item.description"
        :icon="item.icon"
        :duration="item.duration"
        :dismissible="item.dismissible"
        :close-label="item.closeLabel ?? closeLabel"
        :action-label="item.action?.label"
        :rich="richColors"
        :index="i"
        @dismiss="dismiss(item.id)"
        @action="act(item)"
      />
    </div>
  </Teleport>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-toast-container {
    position: fixed;
    z-index: tokens.z-index('toast');
    display: flex;
    flex-direction: column-reverse;
    pointer-events: none;
    gap: 0;
    padding: tokens.space('lg');

    &--bottom-center {
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    }

    &--bottom-right {
      bottom: 0;
      right: 0;
    }

    &--bottom-left {
      bottom: 0;
      left: 0;
    }

    &--top-center {
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      flex-direction: column;
    }

    &--top-right {
      top: 0;
      right: 0;
      flex-direction: column;
    }

    &--top-left {
      top: 0;
      left: 0;
      flex-direction: column;
    }

    &--expanded {
      gap: tokens.space('sm');

      .#{$prefix}-toast {
        transform: scale(1) translateY(0) !important;
        opacity: 1 !important;
      }
    }
  }
</style>
