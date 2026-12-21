<script setup lang="ts">
  import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { createFocusTrap, createScrollLock } from '@grundtone/utils';
  import type { FocusTrap } from '@grundtone/utils';
  import type { ModalProps } from './types';

  const props = withDefaults(defineProps<ModalProps>(), {
    closeLabel: 'Luk',
    persistent: false,
    transition: 'scale',
    ariaLabel: undefined,
    variant: 'default',
    size: 'md',
    initialFocus: undefined,
  });

  const emit = defineEmits<{
    'update:open': [value: boolean];
    close: [];
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-modal`);
  const autoId = `modal-title-${useId()}`;
  const titleId = computed(() => autoId);

  const dialogRef = ref<HTMLElement | null>(null);
  let focusTrap: FocusTrap | null = null;
  const scrollLock = createScrollLock();
  let previousFocus: HTMLElement | null = null;

  function handleClose() {
    if (props.persistent) return;
    emit('update:open', false);
    emit('close');
  }

  function handleBackdropClick(e: MouseEvent) {
    if (e.target === e.currentTarget) handleClose();
  }

  // Escape belongs to the topmost layer. Stopping it here means a modal opened
  // from another modal (or from a drawer, or inside anything that listens on
  // the document) closes alone, one layer per press. A persistent modal keeps
  // it too, so Escape never reaches a layer underneath it.
  function handleKeydown(e: Event) {
    if ((e as { key?: string }).key !== 'Escape') return;
    e.stopPropagation();
    handleClose();
  }

  function onOpenChange(isOpen: boolean) {
    if (isOpen) {
      previousFocus = document.activeElement as HTMLElement;
      scrollLock.lock();

      // Focus trap — delayed to let Teleport render
      window.requestAnimationFrame(() => {
        if (dialogRef.value) {
          focusTrap = createFocusTrap(dialogRef.value);
          focusTrap.activate();
          if (props.initialFocus) {
            dialogRef.value
              .querySelector<HTMLElement>(props.initialFocus)
              ?.focus();
          }
        }
      });
    } else {
      focusTrap?.deactivate();
      focusTrap = null;
      scrollLock.unlock();
      if (previousFocus) previousFocus.focus();
    }
  }

  watch(() => props.open, onOpenChange);

  // A modal that is already open when it mounts (e.g. rendered with
  // open=true) gets its focus trap and scroll lock too. Not in setup, so the
  // server never touches the document.
  onMounted(() => {
    if (props.open) onOpenChange(true);
  });

  onBeforeUnmount(() => {
    focusTrap?.deactivate();
    scrollLock.unlock();
  });
</script>

<template>
  <Teleport to="body">
    <Transition
      :name="transition === 'none' ? undefined : `${base}--${transition}`"
    >
      <div
        v-if="open"
        :class="base"
        @click="handleBackdropClick"
        @keydown="handleKeydown"
      >
        <div
          ref="dialogRef"
          :class="[
            `${base}__dialog`,
            `${base}__dialog--${size}`,
            {
              [`${base}--persistent`]: persistent,
              [`${base}__dialog--window`]: variant === 'window',
            },
          ]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          :aria-label="ariaLabel"
        >
          <div :class="`${base}__header`">
            <h2 :id="titleId" :class="`${base}__title`">{{ title }}</h2>
            <div v-if="$slots.titlebar" :class="`${base}__titlebar-actions`">
              <slot name="titlebar" />
            </div>
            <button
              v-if="!persistent"
              :class="`${base}__close`"
              type="button"
              :aria-label="closeLabel"
              @click="handleClose"
            >
              &times;
            </button>
          </div>

          <div :class="`${base}__body`">
            <slot />
          </div>

          <div v-if="$slots.footer" :class="`${base}__footer`">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-modal {
    position: fixed;
    inset: 0;
    z-index: tokens.z-index('modal-backdrop');
    display: flex;
    align-items: center;
    justify-content: center;
    background: tokens.color('modal-backdrop');
    padding: tokens.space('lg');

    &__dialog {
      position: relative;
      z-index: tokens.z-index('modal');
      background: tokens.color('surface');
      border-radius: tokens.radius('lg');
      box-shadow: tokens.shadow('lg');
      max-width: 32rem;
      width: 100%;
      max-height: 100%;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    // Sizes. md is the previous fixed width. full fills the backdrop, whose
    // padding (--space-lg) is the margin to the viewport edge.
    &__dialog--sm {
      max-width: 24rem;
    }

    &__dialog--lg {
      max-width: 48rem;
    }

    &__dialog--full {
      max-width: none;
      height: 100%;
    }

    &__header {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: space-between;
      gap: tokens.space('sm');
      padding: tokens.space('lg') tokens.space('lg') 0;
    }

    &__title {
      flex: 1 1 auto;
      font-size: tokens.font-size('lg');
      font-weight: tokens.font-weight('semibold');
      color: tokens.color('text');
      margin: 0;
    }

    &__titlebar-actions {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      gap: tokens.space('xs');
      color: tokens.color('text');
      font-size: tokens.font-size('sm');
    }

    &__close {
      background: none;
      border: none;
      cursor: pointer;
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xl');
      line-height: 1;
      padding: tokens.space('xs');
      border-radius: tokens.radius('sm');

      &:hover {
        color: tokens.color('text');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus');
        outline-offset: 2px;
      }
    }

    &__body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: tokens.space('lg');
      color: tokens.color('text');
      font-size: tokens.font-size('base');
      line-height: tokens.line-height('normal');
    }

    &__footer {
      flex-shrink: 0;
      display: flex;
      justify-content: flex-end;
      gap: tokens.space('sm');
      padding: 0 tokens.space('lg') tokens.space('lg');
    }

    // Window: the same frame and title bar as GTCard variant="window" (shared
    // mixins), with the close button in the title bar.
    &__dialog--window {
      @include tokens.window-frame;

      border-radius: tokens.radius('lg');

      .#{$prefix}-modal__header {
        @include tokens.window-titlebar;
      }

      .#{$prefix}-modal__title {
        @include tokens.window-title;

        font-weight: tokens.font-weight('semibold');
      }

      .#{$prefix}-modal__close {
        font-size: tokens.font-size('lg');
        color: tokens.color('text');
      }
    }

    // Vue Transition classes per animation type
    // Backdrop always fades
    &--scale-enter-active,
    &--fade-enter-active,
    &--slide-up-enter-active,
    &--slide-down-enter-active,
    &--slide-right-enter-active {
      animation: gt-fade-in tokens.duration('fast') tokens.ease('ease-out');
    }

    &--scale-leave-active,
    &--fade-leave-active,
    &--slide-up-leave-active,
    &--slide-down-leave-active,
    &--slide-right-leave-active {
      animation: gt-fade-out tokens.duration('fast') ease-in;
    }

    // Dialog animations
    &--scale-enter-active .#{$prefix}-modal__dialog {
      animation: gt-scale-in tokens.duration('fast') tokens.ease('ease-out');
    }

    &--scale-leave-active .#{$prefix}-modal__dialog {
      animation: gt-scale-out tokens.duration('fast') ease-in;
    }

    &--slide-up-enter-active .#{$prefix}-modal__dialog {
      animation: gt-slide-up-in tokens.duration('fast') tokens.ease('ease-out');
    }

    &--slide-up-leave-active .#{$prefix}-modal__dialog {
      animation: gt-slide-up-out tokens.duration('fast') ease-in;
    }

    &--slide-down-enter-active .#{$prefix}-modal__dialog {
      animation: gt-slide-down-in tokens.duration('fast')
        tokens.ease('ease-out');
    }

    &--slide-down-leave-active .#{$prefix}-modal__dialog {
      animation: gt-slide-down-out tokens.duration('fast') ease-in;
    }

    &--slide-right-enter-active .#{$prefix}-modal__dialog {
      animation: gt-slide-right-in tokens.duration('fast')
        tokens.ease('ease-out');
    }

    &--slide-right-leave-active .#{$prefix}-modal__dialog {
      animation: gt-slide-right-out tokens.duration('fast') ease-in;
    }

    // Fade — dialog also fades (no transform)
    &--fade-enter-active .#{$prefix}-modal__dialog {
      animation: gt-fade-in tokens.duration('fast') tokens.ease('ease-out');
    }

    &--fade-leave-active .#{$prefix}-modal__dialog {
      animation: gt-fade-out tokens.duration('fast') ease-in;
    }

    @media (prefers-reduced-motion: reduce) {
      &[class*='-enter-active'],
      &[class*='-leave-active'],
      &[class*='-enter-active'] .#{$prefix}-modal__dialog,
      &[class*='-leave-active'] .#{$prefix}-modal__dialog {
        animation: none;
      }
    }
  }
</style>
