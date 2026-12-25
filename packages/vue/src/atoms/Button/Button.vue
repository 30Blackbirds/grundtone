<script setup lang="ts">
  import { computed, useAttrs } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { ButtonProps } from './types';

  const props = withDefaults(defineProps<ButtonProps>(), {
    variant: 'primary',
    size: 'md',
    rounded: undefined,
    as: 'button',
    disabled: false,
    loading: false,
    block: false,
    raised: false,
  });

  const emit = defineEmits<{
    click: [event: MouseEvent];
  }>();

  // Attributes are bound by hand so a disabled link can drop href/to.
  defineOptions({ inheritAttrs: false });
  const attrs = useAttrs();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-btn`);

  const isNativeButton = computed(() => props.as === 'button');
  const inert = computed(() => props.disabled || props.loading);

  // A disabled component (e.g. a router link) renders as a plain <a> without
  // a destination: most link components require `to` and cannot drop it.
  const tag = computed(() =>
    props.disabled && typeof props.as !== 'string' ? 'a' : props.as,
  );

  const boundAttrs = computed(() => {
    if (isNativeButton.value) {
      return {
        ...attrs,
        disabled: inert.value,
        'aria-disabled': inert.value,
      };
    }
    const rest = { ...attrs };
    if (props.disabled) {
      delete rest.href;
      delete rest.to;
      rest.tabindex = -1;
    }
    return { ...rest, 'aria-disabled': inert.value ? 'true' : undefined };
  });

  function handleClick(event: MouseEvent) {
    if (inert.value) {
      if (!isNativeButton.value) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      return;
    }
    emit('click', event);
  }

  function handleKeydown(event: KeyboardEvent) {
    if (isNativeButton.value || !inert.value) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
</script>

<template>
  <component
    :is="tag"
    v-bind="boundAttrs"
    :class="[
      base,
      `${base}--${variant}`,
      `${base}--${size}`,
      {
        [`${base}--block`]: block,
        [`${base}--raised`]: raised,
        [`${base}--loading`]: loading,
        [`${base}--disabled`]: disabled,
      },
    ]"
    :style="rounded ? { borderRadius: `var(--radius-${rounded})` } : undefined"
    :aria-busy="loading"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <span v-if="loading" :class="`${base}__spinner`" aria-hidden="true" />
    <span
      :class="[`${base}__content`, { [`${base}__content--hidden`]: loading }]"
    >
      <slot />
    </span>
  </component>
</template>

<style lang="scss">
  // CSS class prefix — matches getClassPrefix() default from @grundtone/core
  $prefix: 'gt' !default;

  .#{$prefix}-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: tokens.space('xs');
    border: 1px solid transparent;
    border-radius: tokens.radius('md');
    font-family: tokens.font-family('base');
    font-weight: tokens.font-weight('medium');
    line-height: tokens.line-height('tight');
    cursor: pointer;
    text-decoration: none;
    transition:
      background-color tokens.duration('fast') tokens.ease('ease-out'),
      border-color tokens.duration('fast') tokens.ease('ease-out'),
      color tokens.duration('fast') tokens.ease('ease-out'),
      box-shadow tokens.duration('fast') tokens.ease('ease-out');

    // Sizes
    &--sm {
      font-size: tokens.font-size('sm');
      padding: tokens.space('xs') tokens.space('sm');
    }

    &--md {
      font-size: tokens.font-size('base');
      padding: tokens.space('sm') tokens.space('md');
    }

    &--lg {
      font-size: tokens.font-size('lg');
      padding: tokens.space('md') tokens.space('xl');
    }

    // Variants
    &--primary {
      background-color: tokens.color('primary');
      color: tokens.color('on-primary');
      border-color: tokens.color('primary');

      &:hover:not(:disabled, [aria-disabled='true']) {
        background-color: tokens.color('primary-dark');
        border-color: tokens.color('primary-dark');
      }

      &:active:not(:disabled, [aria-disabled='true']) {
        background-color: tokens.color('primary-dark');
      }
    }

    &--secondary {
      background-color: tokens.color('secondary');
      color: tokens.color('text');
      border-color: tokens.color('secondary');

      &:hover:not(:disabled, [aria-disabled='true']) {
        background-color: tokens.color('secondary-dark');
        border-color: tokens.color('secondary-dark');
      }
    }

    &--outlined {
      background-color: transparent;
      color: tokens.color('primary');
      border-color: tokens.color('border-medium');

      &:hover:not(:disabled, [aria-disabled='true']) {
        background-color: tokens.color('primary');
        color: tokens.color('on-primary');
        border-color: tokens.color('primary');
      }
    }

    &--negative {
      background-color: tokens.color('error');
      color: tokens.color('on-primary');
      border-color: tokens.color('error');

      &:hover:not(:disabled, [aria-disabled='true']) {
        background-color: tokens.color('error-dark');
        border-color: tokens.color('error-dark');
      }
    }

    &--unstyled {
      background: none;
      border: none;
      padding: 0;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    // Looks like a text link, stays a real <button> (or <a> through `as`).
    // No padding box, so it sits inline in running text; `block` still works.
    &--link {
      display: inline;
      padding: 0;
      border: 0;
      border-radius: tokens.radius('xs');
      background: none;
      color: tokens.color('primary');
      font: inherit;
      text-align: inherit;
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.15em;
      vertical-align: baseline;

      &:hover:not(:disabled, [aria-disabled='true']) {
        color: tokens.color('primary-dark');
        text-decoration-thickness: 2px;
      }

      .#{$prefix}-btn__content {
        display: inline;
      }
    }

    // States
    &:focus-visible {
      @include tokens.focus;
    }

    &--disabled,
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &--block {
      display: flex;
      width: 100%;
    }

    &--loading {
      position: relative;
      cursor: wait;
    }

    // Children
    &__content {
      display: inline-flex;
      align-items: center;
      gap: tokens.space('xs');

      &--hidden {
        visibility: hidden;
      }
    }

    &__spinner {
      position: absolute;
      width: 1em;
      height: 1em;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: tokens.radius('full');
      animation: #{$prefix}-btn-spin 0.6s linear infinite;
    }
  }

  // Prevent browser/framework anchor styles from overriding button variant colors
  a.#{$prefix}-btn[class] {
    text-decoration: none;
  }

  a.#{$prefix}-btn--primary {
    color: tokens.color('on-primary');
  }

  a.#{$prefix}-btn--secondary {
    color: tokens.color('text');
  }

  a.#{$prefix}-btn--outlined {
    color: tokens.color('primary');

    &:hover {
      color: tokens.color('on-primary');
    }
  }

  a.#{$prefix}-btn--negative {
    color: tokens.color('on-primary');
  }

  // Beats the `a.gt-btn[class]` reset above: the link variant keeps its line.
  a.#{$prefix}-btn--link[class] {
    color: tokens.color('primary');
    text-decoration: underline;

    &:hover {
      color: tokens.color('primary-dark');
    }
  }

  // Raised: `raised` on one button, .buttons-raised on any ancestor. Last, and
  // with one class more, so it wins over the variants and the anchor rules.
  :is(.#{$prefix}-btn--raised, .buttons-raised *).#{$prefix}-btn {
    &--primary,
    &--secondary,
    &--outlined {
      @include tokens.button-raised;
    }

    &--outlined {
      @include tokens.button-raised-plain;
    }

    &--negative {
      @include tokens.button-raised('error');
      @include tokens.button-raised-plain('error');
    }
  }

  @keyframes #{$prefix}-btn-spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
