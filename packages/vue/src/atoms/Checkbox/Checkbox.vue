<script setup lang="ts">
  import { computed, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import type { CheckboxProps } from './types';
  import { RequiredMark } from '../Input/RequiredMark';

  const props = withDefaults(defineProps<CheckboxProps>(), {
    modelValue: false,
    required: false,
    disabled: false,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: boolean];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  defineOptions({ inheritAttrs: false });
  const { frameAttrs, controlAttrs, describedBy } = useControlAttrs();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-choice`);
  const autoId = `checkbox-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);

  // The label holds the messages too, so with an error the input is named by the
  // label text alone and described by the error; otherwise it is read twice.
  const labelId = computed(() => `${inputId.value}-label`);
  const errorId = computed(() => `${inputId.value}-error`);

  function handleChange() {
    if (props.disabled) return;
    emit('update:modelValue', !props.modelValue);
  }
</script>

<template>
  <label
    :class="[
      base,
      `${base}--checkbox`,
      {
        [`${base}--checked`]: modelValue,
        [`${base}--disabled`]: disabled,
        [`${base}--error`]: !!errorText,
      },
    ]"
    :for="inputId"
    v-bind="frameAttrs()"
  >
    <input
      :aria-labelledby="errorText && label ? labelId : undefined"
      v-bind="controlAttrs()"
      :id="inputId"
      :class="`${base}__input`"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      :name="name"
      :required="required"
      :aria-invalid="errorText ? true : undefined"
      :aria-describedby="describedBy(errorText ? errorId : undefined)"
      @change="handleChange"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    />
    <span :class="`${base}__indicator`" aria-hidden="true" />
    <span v-if="label || helpText || errorText" :class="`${base}__body`">
      <span v-if="label" :id="labelId" :class="`${base}__label`">
        {{ label }}
        <RequiredMark v-if="required" />
      </span>
      <span
        v-if="errorText"
        :id="errorId"
        :class="`${p}-input-error`"
        role="alert"
        >{{ errorText }}</span
      >
      <span v-else-if="helpText" :class="`${base}__hint`">{{ helpText }}</span>
    </span>
  </label>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-choice {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: tokens.space('sm');
    cursor: pointer;

    // Invisible, but exactly on the indicator: the native input is what a click,
    // a touch-exploring screen reader or a browser test hits.
    &__input {
      position: absolute;
      width: 1.25rem;
      height: 1.25rem;
      margin: 0.125rem 0 0;
      opacity: 0;
      cursor: inherit;
    }

    &__indicator {
      flex-shrink: 0;
      pointer-events: none; // the input on top of it takes the click
      width: 1.25rem;
      height: 1.25rem;
      margin-top: 0.125rem;
      border: 2px solid tokens.color('border-medium');
      background: tokens.color('background');
      transition:
        border-color tokens.duration('fast') tokens.ease('ease'),
        background-color tokens.duration('fast') tokens.ease('ease');
      display: flex;
      align-items: center;
      justify-content: center;
    }

    &__body {
      display: flex;
      flex-direction: column;
      gap: tokens.space('xs');
    }

    &__label {
      font-size: tokens.font-size('base');
      color: tokens.color('text');
      line-height: tokens.line-height('normal');
    }

    &__hint {
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
      margin: 0;
    }

    &__content {
      display: none;
      padding-top: tokens.space('xs');
    }

    &--radio .#{$prefix}-choice__indicator {
      border-radius: tokens.radius('full');

      &::after {
        content: '';
        width: 0.5rem;
        height: 0.5rem;
        border-radius: tokens.radius('full');
        background: transparent;
        transition: background-color tokens.duration('fast') tokens.ease('ease');
      }
    }

    &--checkbox .#{$prefix}-choice__indicator {
      border-radius: tokens.radius('sm');

      &::after {
        content: '';
        width: 0.625rem;
        height: 0.375rem;
        border-left: 2px solid transparent;
        border-bottom: 2px solid transparent;
        transform: rotate(-45deg) translateY(-0.0625rem);
        transition: border-color tokens.duration('fast') tokens.ease('ease');
      }
    }

    // Before the checked fill, or the mark is white on a pale box.
    &--disabled .#{$prefix}-choice__indicator {
      background: tokens.color('surface-alt');
    }

    &--checked .#{$prefix}-choice__indicator {
      border-color: tokens.color('primary');
      background: tokens.color('primary');
    }

    &--checked.#{$prefix}-choice--radio .#{$prefix}-choice__indicator::after {
      background: tokens.color('background');
    }

    &--checked.#{$prefix}-choice--checkbox
      .#{$prefix}-choice__indicator::after {
      border-left-color: tokens.color('background');
      border-bottom-color: tokens.color('background');
    }

    &--checked .#{$prefix}-choice__content {
      display: block;
    }

    &__input:focus-visible + .#{$prefix}-choice__indicator {
      outline: 2px solid tokens.color('focus-ring');
      outline-offset: 2px;
    }

    &--error .#{$prefix}-choice__indicator {
      border-color: tokens.color('error');
    }

    &--disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
</style>
