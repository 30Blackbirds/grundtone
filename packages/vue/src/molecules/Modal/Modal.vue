<script setup lang="ts">
  import {
    computed,
    inject,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    useId,
    watch,
  } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { createFocusTrap, createScrollLock } from '@grundtone/utils';
  import type { FocusTrap } from '@grundtone/utils';
  import { toastElements } from '../Toast/elements';
  import { GT_DIALOG_DEFAULTS_KEY } from './dialogDefaults';
  import { useDoubleClickGuard } from './doubleClick';
  import type { ModalProps } from './types';

  const props = withDefaults(defineProps<ModalProps>(), {
    closeLabel: undefined,
    persistent: false,
    transition: undefined,
    ariaLabel: undefined,
    variant: undefined,
    closePosition: undefined,
    closeIcon: undefined,
    titleAlign: undefined,
    size: 'md',
    initialFocus: undefined,
  });

  const emit = defineEmits<{
    'update:open': [value: boolean];
    close: [];
  }>();

  // Prop first, then the app's dialog defaults, then the built-in look.
  const defaults = inject(GT_DIALOG_DEFAULTS_KEY, {});
  const transitionName = computed(
    () => props.transition ?? defaults.transition ?? 'scale',
  );
  const closeName = computed(
    () => props.closeLabel ?? defaults.closeLabel ?? 'Close',
  );
  const isWindow = computed(
    () => (props.variant ?? defaults.variant) === 'window',
  );
  const closeFirst = computed(
    () =>
      isWindow.value &&
      (props.closePosition ?? defaults.closePosition) === 'start',
  );
  const closeBox = computed(
    () => isWindow.value && (props.closeIcon ?? defaults.closeIcon) === 'box',
  );
  const titleCentered = computed(
    () =>
      isWindow.value && (props.titleAlign ?? defaults.titleAlign) === 'center',
  );
  // Markup order is visual order, so Tab follows what is on screen. A centred
  // title has room for one element on each side.
  const headerParts = computed(() => {
    if (closeFirst.value) return ['close', 'title', 'actions'];
    return titleCentered.value
      ? ['actions', 'title', 'close']
      : ['title', 'actions', 'close'];
  });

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

  const rememberClick = useDoubleClickGuard(() => props.open);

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

      // The dialog itself as soon as it is there, so that Escape is heard from
      // the start. Not a button in it yet: the key press that opened the modal
      // may still be under way and would click it.
      void nextTick(() => dialogRef.value?.focus());

      window.requestAnimationFrame(() => {
        if (dialogRef.value) {
          focusTrap = createFocusTrap(dialogRef.value, {
            also: toastElements,
          });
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
      :name="
        transitionName === 'none' ? undefined : `${base}--${transitionName}`
      "
    >
      <div
        v-if="open"
        :class="base"
        @click.capture="rememberClick"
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
              [`${base}__dialog--window`]: isWindow,
              [`${base}__dialog--title-center`]: titleCentered,
            },
          ]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          :aria-label="ariaLabel"
          tabindex="-1"
        >
          <div :class="`${base}__header`">
            <template v-for="part in headerParts" :key="part">
              <h2
                v-if="part === 'title'"
                :id="titleId"
                :class="`${base}__title`"
              >
                {{ title }}
              </h2>
              <div
                v-else-if="part === 'actions' && $slots.titlebar"
                :class="`${base}__titlebar-actions`"
              >
                <slot name="titlebar" />
              </div>
              <button
                v-else-if="part === 'close' && !persistent"
                :class="[
                  `${base}__close`,
                  { [`${base}__close--box`]: closeBox },
                ]"
                type="button"
                :aria-label="closeName"
                @click="handleClose"
              >
                <template v-if="!closeBox">&times;</template>
              </button>
            </template>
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

      // Holds focus after a click on text in it, not a stop for Tab.
      &:focus {
        outline: none;
      }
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
      @include tokens.window-close;
    }

    &__body {
      // Holds absolute content, such as labels for screen readers: loose, it is
      // placed against the page and makes that scroll too.
      position: relative;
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

      .#{$prefix}-modal__close--box {
        @include tokens.window-close-box;
      }
    }

    &__dialog--title-center &__header {
      @include tokens.window-titlebar-centered('.#{$prefix}-modal__title');
    }

    // Closed, only still fading: a click is for the page under it.
    &[class*='-leave-active'] {
      pointer-events: none;
    }

    // On a phone the toasts are as wide as the screen. The dialog stays in the
    // middle while it is clear of them, and else moves and gets lower.
    @media (max-width: 639px) {
      flex-direction: column;

      &::before,
      &::after {
        content: '';
        flex: 1 0 0;
      }

      &::before {
        min-height: calc(var(--gt-toast-room-top, 0px) - tokens.space('lg'));
      }

      &::after {
        min-height: calc(var(--gt-toast-room-bottom, 0px) - tokens.space('lg'));
      }

      &__dialog {
        min-height: 0;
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
    &--rise-leave-active,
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

    // Rise: in with the .animate-rise tokens, out with a fade. The backdrop
    // fades for as long, because Vue ends the transition with the backdrop.
    &--rise-enter-active {
      animation: gt-fade-in var(--rise-duration, #{tokens.duration('base')})
        tokens.ease('ease-out');
    }

    &--rise-enter-active .#{$prefix}-modal__dialog {
      animation: gt-rise var(--rise-duration, #{tokens.duration('base')})
        tokens.ease('ease-out');
    }

    // Fade — dialog also fades (no transform)
    &--fade-enter-active .#{$prefix}-modal__dialog {
      animation: gt-fade-in tokens.duration('fast') tokens.ease('ease-out');
    }

    &--fade-leave-active .#{$prefix}-modal__dialog,
    &--rise-leave-active .#{$prefix}-modal__dialog {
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
