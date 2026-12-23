<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../Icon';
  import type { TagProps } from './types';

  const props = withDefaults(defineProps<TagProps>(), {
    removeLabel: (label: string) => `Remove ${label}`,
    value: undefined,
    icon: undefined,
    dismissible: false,
    selected: undefined,
    size: 'md',
    shape: 'pill',
    disabled: false,
  });

  const emit = defineEmits<{
    click: [value: string | undefined];
    dismiss: [value: string | undefined];
    'update:selected': [value: boolean];
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-tag`);

  // A tag given `selected` is a toggle button. A button cannot hold the remove
  // button, so a dismissible one keeps a span root with the toggle inside it.
  const selectable = computed(() => props.selected !== undefined);
  const rootIsButton = computed(() => selectable.value && !props.dismissible);
  const bodyIsButton = computed(() => selectable.value && props.dismissible);
  const toggleAttrs = computed(() => ({
    type: 'button' as const,
    'aria-pressed': props.selected,
    disabled: props.disabled,
  }));
  const rootAttrs = computed(() => {
    if (rootIsButton.value) return toggleAttrs.value;
    return {
      tabindex: selectable.value ? undefined : 0,
      'aria-disabled': props.disabled || undefined,
    };
  });

  /** Enter and Space on a tag without a button; buttons click by themselves. */
  function handleKey(e: Event) {
    if (selectable.value) return;
    e.preventDefault();
    handleClick();
  }

  function handleClick() {
    if (props.disabled) return;
    emit('click', props.value);
    emit('update:selected', !props.selected);
  }

  function handleDismiss(e: Event) {
    e.stopPropagation();
    if (props.disabled) return;
    emit('dismiss', props.value);
  }
</script>

<template>
  <component
    :is="rootIsButton ? 'button' : 'span'"
    :class="[
      base,
      `${base}--${size}`,
      {
        [`${base}--selected`]: selected,
        [`${base}--disabled`]: disabled,
        [`${base}--square`]: shape === 'square',
      },
    ]"
    v-bind="rootAttrs"
    @click="handleClick"
    @keydown.enter.self="handleKey"
    @keydown.space.self="handleKey"
  >
    <component
      :is="bodyIsButton ? 'button' : 'span'"
      :class="`${base}__body`"
      v-bind="bodyIsButton ? toggleAttrs : {}"
    >
      <GTIcon v-if="icon" :name="icon" size="xs" :class="`${base}__icon`" />
      <span :class="`${base}__label`">{{ label }}</span>
    </component>
    <button
      v-if="dismissible"
      type="button"
      :class="`${base}__dismiss`"
      :aria-label="removeLabel(label)"
      :disabled="disabled"
      @click="handleDismiss"
    >
      &times;
    </button>
  </component>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-tag {
    display: inline-flex;
    align-items: center;
    gap: tokens.space('xs');
    border: 1px solid tokens.color('border-medium');
    border-radius: tokens.radius('full');
    background: tokens.color('background');
    color: tokens.color('text');
    cursor: pointer;
    white-space: nowrap;
    vertical-align: middle;
    margin: 0;
    font-family: inherit;
    transition:
      background-color tokens.duration('fast') tokens.ease('ease'),
      border-color tokens.duration('fast') tokens.ease('ease'),
      color tokens.duration('fast') tokens.ease('ease');

    &:hover {
      background: tokens.color('surface-alt');
    }

    &:focus-visible {
      outline: 2px solid tokens.color('focus-ring');
      outline-offset: 2px;
    }

    &--sm {
      padding: 0.0625rem tokens.space('sm');
      font-size: tokens.font-size('xs');
      line-height: tokens.line-height('normal');
    }

    &--md {
      padding: tokens.space('xs') tokens.space('md');
      font-size: tokens.font-size('sm');
      line-height: tokens.line-height('normal');
    }

    &--selected {
      background: tokens.color('primary');
      border-color: tokens.color('primary');
      color: var(--color-on-primary, #fff);

      &:hover {
        opacity: 0.9;
      }
    }

    &--disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }

    &__body {
      display: inline-flex;
      align-items: center;
      gap: tokens.space('xs');
    }

    button#{&}__body {
      background: none;
      border: none;
      border-radius: inherit;
      padding: 0;
      cursor: pointer;
      color: inherit;
      font: inherit;

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }

    // Square corners; the font is a token so a theme can keep its own.
    &--square {
      border-radius: tokens.radius('xs');
      font-family: var(--gt-tag-square-font, #{tokens.font-family('mono')});
    }

    &__icon {
      flex-shrink: 0;
    }

    &__dismiss {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      cursor: pointer;
      color: inherit;
      opacity: 0.6;
      padding: 0;
      margin-left: calc(-1 * #{tokens.space('xs')});
      font-size: 1em;
      line-height: 1;
      border-radius: tokens.radius('full');
      width: 1.25em;
      height: 1.25em;
      transition: opacity tokens.duration('fast') tokens.ease('ease');

      &:hover {
        opacity: 1;
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 1px;
      }
    }
  }
</style>
