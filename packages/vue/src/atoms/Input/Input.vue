<script setup lang="ts">
  import { computed, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import {
    defaultCounterText,
    defaultOverLimitText,
    useCharCount,
  } from '../../composables/useCharCount';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import type { InputProps } from './types';
  import { RequiredMark } from './RequiredMark';

  const props = withDefaults(defineProps<InputProps>(), {
    type: 'text',
    size: 'md',
    rounded: undefined,
    disabled: false,
    readonly: false,
    required: false,
    block: false,
    width: undefined,
    charWidth: undefined,
    prefix: undefined,
    suffix: undefined,
    optionalLabel: undefined,
    min: undefined,
    max: undefined,
    step: undefined,
    maxChars: undefined,
    counterText: defaultCounterText,
    overLimitText: defaultOverLimitText,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  defineOptions({ inheritAttrs: false });
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-input`);

  const autoId = `input-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);
  const descriptionId = computed(() =>
    props.errorText || props.helpText ? `${inputId.value}-desc` : undefined,
  );

  const { isOverLimit, countText } = useCharCount(props);

  const hasWrapper = computed(() => !!props.prefix || !!props.suffix);

  const inputWidthClass = computed(() => {
    if (props.charWidth) return `${base.value}-char-${props.charWidth}`;
    if (props.width) return `${base.value}-width-${props.width}`;
    return undefined;
  });

  function handleInput(event: Event) {
    emit('update:modelValue', (event.target as HTMLInputElement).value);
  }

  // The same field with and without a prefix or suffix around it.
  const control = () => ({
    ...controlAttrs(),
    id: inputId.value,
    type: props.type,
    class: [
      base.value,
      `${base.value}--${props.size}`,
      inputWidthClass.value,
      {
        [`${base.value}--error`]: !!props.errorText || isOverLimit.value,
        [`${base.value}--disabled`]: props.disabled,
        [`${base.value}--readonly`]: props.readonly,
      },
    ],
    style: props.rounded
      ? { borderRadius: `var(--radius-${props.rounded})` }
      : undefined,
    value: props.modelValue,
    placeholder: props.placeholder,
    disabled: props.disabled,
    readonly: props.readonly,
    required: props.required,
    name: props.name,
    autocomplete: props.autocomplete,
    inputmode: props.inputmode,
    maxlength: props.maxlength,
    min: props.min,
    max: props.max,
    step: props.step,
    'aria-invalid': invalid(!!props.errorText || isOverLimit.value, 'false'),
    'aria-describedby': describedBy(descriptionId.value),
    'aria-required': props.required,
    onInput: handleInput,
    onFocus: (event: FocusEvent) => emit('focus', event),
    onBlur: (event: FocusEvent) => emit('blur', event),
  });
</script>

<template>
  <div
    :class="[`${base}-field`, { [`${base}-field--block`]: block }]"
    v-bind="frameAttrs()"
  >
    <!-- Label -->
    <label v-if="label" :for="inputId" :class="`${base}-label`">
      {{ label }}<RequiredMark v-if="required" />
      <span
        v-if="optionalLabel && !required"
        :class="`${base}-label__optional`"
      >
        {{ optionalLabel }}
      </span>
    </label>

    <!-- Help text: between label and input (designsystem.dk guideline) -->
    <p
      v-if="helpText && !errorText"
      :id="descriptionId"
      :class="`${base}-hint`"
    >
      {{ helpText }}
    </p>

    <!-- Error message: between label and input (designsystem.dk guideline) -->
    <p
      v-if="errorText"
      :id="descriptionId"
      :class="`${base}-error`"
      role="alert"
    >
      {{ errorText }}
    </p>

    <!-- Input with optional prefix/suffix wrapper -->
    <div
      v-if="hasWrapper"
      :class="[
        `${base}-wrapper`,
        { [`${base}-wrapper--prefix`]: prefix },
        { [`${base}-wrapper--suffix`]: suffix },
      ]"
    >
      <div v-if="prefix" :class="`${base}-prefix`" aria-hidden="true">
        {{ prefix }}
      </div>
      <input v-bind="control()" />
      <div v-if="suffix" :class="`${base}-suffix`" aria-hidden="true">
        {{ suffix }}
      </div>
    </div>

    <!-- Input without wrapper -->
    <input v-else v-bind="control()" />

    <!-- Character count -->
    <p
      v-if="countText !== undefined"
      :class="[`${base}-count`, { [`${base}-count--over`]: isOverLimit }]"
      aria-live="polite"
    >
      {{ countText }}
    </p>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-input-field {
    display: flex;
    flex-direction: column;
    gap: tokens.space('xs');

    &--block {
      width: 100%;
    }
  }

  .#{$prefix}-input-label {
    font-size: tokens.font-size('sm');
    font-weight: tokens.font-weight('medium');
    color: tokens.color('text');
    line-height: tokens.line-height('tight');

    &__optional {
      font-weight: tokens.font-weight('normal');
      color: tokens.color('text-secondary');
    }

    &__required {
      margin-left: 0.125em;
      color: tokens.color('error');

      // Drawn here, so that the text of the label is the label alone. An element
      // with its own star keeps that.
      &:empty::before {
        content: ' *';
      }
    }
  }

  // The help and error lines of every field component. GTSelect and
  // GTAutocomplete name the help line `-input-help`.
  .#{$prefix}-input-hint,
  .#{$prefix}-input-help {
    font-size: tokens.font-size('sm');
    line-height: tokens.line-height('normal');
    color: tokens.color('text-secondary');
    margin: 0;
  }

  .#{$prefix}-input-error {
    font-size: tokens.font-size('sm');
    line-height: tokens.line-height('normal');
    color: tokens.color('error');
    font-weight: tokens.font-weight('semibold');
    margin: 0;
  }

  // The counter under a field with a limit, here and in GTTextarea.
  .#{$prefix}-input-count,
  .#{$prefix}-textarea-count {
    font-size: tokens.font-size('sm');
    color: tokens.color('text-secondary');
    margin-top: tokens.space('xs');

    &--over {
      color: tokens.color('error');
      font-weight: tokens.font-weight('semibold');
    }
  }

  .#{$prefix}-input {
    display: block;
    width: 100%;
    border: 1px solid tokens.color('border-medium');
    border-radius: tokens.radius('md');
    background-color: tokens.color('background');
    color: tokens.color('text');
    font-family: tokens.font-family('base');
    transition:
      border-color tokens.duration('fast') tokens.ease('ease-out'),
      box-shadow tokens.duration('fast') tokens.ease('ease-out');

    &::placeholder {
      color: tokens.color('text-placeholder');
      opacity: 1;
    }

    &:focus {
      outline: none;
      border-color: tokens.color('primary');
      box-shadow: 0 0 0 3px tokens.color('focus-ring');
    }

    // On an iPhone these have a width, a height and a centred text of their own.
    &:is([type='date'], [type='time'], [type='datetime-local']) {
      appearance: none;
      box-sizing: border-box;
      min-width: 0;
    }

    &::-webkit-date-and-time-value {
      min-height: 1lh;
      margin: 0;
      text-align: start;
    }

    // The parts of a date or a time have padding of their own, which makes the
    // field taller than the others.
    @each $part in '', '-fields-wrapper', '-day-field', '-month-field',
      '-year-field', '-hour-field', '-minute-field', '-second-field',
      '-millisecond-field', '-ampm-field', '-meridiem-field'
    {
      &::-webkit-datetime-edit#{$part} {
        padding-block: 0;
      }
    }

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

    // Width presets (rem-based, per designsystem.dk)
    &-width-xxs {
      max-width: 8rem;
    }
    &-width-xs {
      max-width: 16rem;
    }
    &-width-s {
      max-width: 24rem;
    }
    &-width-m {
      max-width: 32rem;
    }
    &-width-l {
      max-width: 40rem;
    }
    &-width-xl {
      max-width: 48rem;
    }

    // Width by character count — includes padding compensation
    &-char-4 {
      max-width: calc(4ch + 2 * #{tokens.space('md')} + 2px);
    }
    &-char-8 {
      max-width: calc(8ch + 2 * #{tokens.space('md')} + 2px);
    }
    &-char-11 {
      max-width: calc(11ch + 2 * #{tokens.space('md')} + 2px);
    }
    &-char-27 {
      max-width: calc(27ch + 2 * #{tokens.space('md')} + 2px);
    }

    // States
    &--error {
      border-color: tokens.color('error');

      &:focus {
        border-color: tokens.color('error');
        box-shadow: 0 0 0 3px
          color-mix(in srgb, #{tokens.color('error')} 70%, transparent);
      }
    }

    &--disabled,
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      background-color: tokens.color('surface-alt');
    }

    &--readonly,
    &:read-only {
      background-color: tokens.color('surface-alt');
      cursor: default;
    }
  }

  // Prefix / suffix wrapper
  .#{$prefix}-input-wrapper {
    display: flex;
    align-items: stretch;

    .#{$prefix}-input {
      flex: 1;
      min-width: 0;
    }

    &--prefix .#{$prefix}-input {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }

    &--suffix .#{$prefix}-input {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
  }

  .#{$prefix}-input-prefix,
  .#{$prefix}-input-suffix {
    display: flex;
    align-items: center;
    padding: tokens.space('sm') tokens.space('md');
    background-color: tokens.color('surface');
    border: 1px solid tokens.color('border-medium');
    color: tokens.color('text-secondary');
    font-size: tokens.font-size('base');
    white-space: nowrap;
  }

  .#{$prefix}-input-prefix {
    border-right: 0;
    border-radius: tokens.radius('md') 0 0 tokens.radius('md');
  }

  .#{$prefix}-input-suffix {
    border-left: 0;
    border-radius: 0 tokens.radius('md') tokens.radius('md') 0;
  }
</style>
