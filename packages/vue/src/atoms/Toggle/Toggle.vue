<script setup lang="ts">
  import { computed, useAttrs, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import type { ToggleProps } from './types';

  const props = withDefaults(defineProps<ToggleProps>(), {
    modelValue: false,
    size: 'md',
    disabled: false,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: boolean];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  defineOptions({ inheritAttrs: false });
  const attrs = useAttrs();
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();
  const formId = () => attrs.form as string | undefined;

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-toggle`);
  const autoId = `toggle-${useId()}`;
  const toggleId = computed(() => props.id ?? autoId);

  const descId = computed(() =>
    props.errorText || props.helpText ? `${toggleId.value}-desc` : undefined,
  );

  function toggle() {
    if (props.disabled) return;
    emit('update:modelValue', !props.modelValue);
  }
</script>

<template>
  <div
    :class="[`${base}-field`, { [`${base}-field--message`]: !!descId }]"
    v-bind="frameAttrs()"
  >
    <label v-if="label" :for="toggleId" :class="`${base}-label`">
      {{ label }}
    </label>
    <button
      v-bind="controlAttrs()"
      :id="toggleId"
      type="button"
      role="switch"
      :name="name"
      :aria-checked="!!modelValue"
      :aria-invalid="invalid(!!errorText)"
      :aria-describedby="describedBy(descId)"
      :class="[
        base,
        `${base}--${size}`,
        {
          [`${base}--checked`]: modelValue,
          [`${base}--disabled`]: disabled,
        },
      ]"
      :disabled="disabled"
      :aria-disabled="disabled"
      @click="toggle"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    >
      <span :class="`${base}__track`" />
      <span :class="`${base}__thumb`" />
    </button>
    <p v-if="errorText" :id="descId" :class="`${p}-input-error`" role="alert">
      {{ errorText }}
    </p>
    <p v-else-if="helpText" :id="descId" :class="`${p}-input-hint`">
      {{ helpText }}
    </p>
    <!-- A button sends nothing with a form; this sends what a checkbox does. -->
    <input
      v-if="name && modelValue"
      type="hidden"
      :name="name"
      :value="attrs.value ?? 'on'"
      :form="formId()"
      :disabled="disabled"
    />
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-toggle-field {
    display: flex;
    align-items: center;
    gap: tokens.space('sm');

    // Label and switch side by side, the message on a line of its own.
    &--message {
      display: grid;
      // The last column takes the rest, or a long message widens the other two.
      grid-template-columns: auto auto minmax(0, 1fr);
      gap: tokens.space('xs') 0;

      // Not a column gap: the empty last column would get one too.
      .#{$prefix}-toggle-label {
        margin-inline-end: tokens.space('sm');
      }

      > p {
        grid-column: 1 / -1;
      }
    }
  }

  .#{$prefix}-toggle-label {
    color: tokens.color('text');
    font-family: tokens.font-family('base');
    font-size: tokens.font-size('sm');
    font-weight: tokens.font-weight('medium');
    cursor: pointer;
    user-select: none;
  }

  .#{$prefix}-toggle {
    position: relative;
    display: inline-flex;
    align-items: center;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    flex-shrink: 0;

    // Track
    &__track {
      display: block;
      background-color: tokens.color('border-medium');
      border-radius: tokens.radius('full');
      transition: background-color tokens.duration('fast') tokens.ease('ease');
    }

    // Thumb
    &__thumb {
      position: absolute;
      background-color: tokens.color('background');
      border-radius: tokens.radius('full');
      box-shadow: tokens.shadow('sm');
      transition: transform tokens.duration('fast') tokens.ease('ease');
      left: 2px;
    }

    // Checked state
    &--checked {
      .#{$prefix}-toggle__track {
        background-color: tokens.color('primary');
      }
    }

    // Sizes — values from @grundtone/core TOGGLE_SIZES
    &--sm {
      .#{$prefix}-toggle__track {
        width: 36px;
        height: 20px;
      }

      .#{$prefix}-toggle__thumb {
        width: 16px;
        height: 16px;
        top: 2px;
      }

      &.#{$prefix}-toggle--checked .#{$prefix}-toggle__thumb {
        transform: translateX(16px);
      }
    }

    &--md {
      .#{$prefix}-toggle__track {
        width: 44px;
        height: 24px;
      }

      .#{$prefix}-toggle__thumb {
        width: 20px;
        height: 20px;
        top: 2px;
      }

      &.#{$prefix}-toggle--checked .#{$prefix}-toggle__thumb {
        transform: translateX(20px);
      }
    }

    &--lg {
      .#{$prefix}-toggle__track {
        width: 52px;
        height: 28px;
      }

      .#{$prefix}-toggle__thumb {
        width: 24px;
        height: 24px;
        top: 2px;
      }

      &.#{$prefix}-toggle--checked .#{$prefix}-toggle__thumb {
        transform: translateX(24px);
      }
    }

    // Focus
    &:focus-visible {
      @include tokens.focus;
      border-radius: tokens.radius('full');
    }

    // Disabled
    &--disabled,
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &--disabled + .#{$prefix}-toggle-label,
    &:disabled + .#{$prefix}-toggle-label {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  // Disabled label (label comes before toggle in DOM)
  .#{$prefix}-toggle-field:has(.#{$prefix}-toggle--disabled)
    .#{$prefix}-toggle-label,
  .#{$prefix}-toggle-field:has(.#{$prefix}-toggle:disabled)
    .#{$prefix}-toggle-label {
    opacity: 0.5;
    cursor: not-allowed;
  }
</style>
