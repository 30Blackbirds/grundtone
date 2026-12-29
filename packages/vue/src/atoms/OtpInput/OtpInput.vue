<script setup lang="ts">
  import { computed, nextTick, ref, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useControlFocus } from '../../composables/useControlFocus';
  import type { OtpInputProps } from './types';
  import { FieldMessage, fieldMessageId } from '../Input/FieldMessage';
  import { RequiredMark } from '../Input/RequiredMark';

  const props = withDefaults(defineProps<OtpInputProps>(), {
    modelValue: '',
    size: 'md',
    length: 6,
    disabled: false,
    digitLabel: (position: number, length: number) =>
      `Digit ${position} of ${length}`,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  const { onFocusin, onFocusout } = useControlFocus(emit);

  const p = computed(() => getClassPrefix());
  const inputBase = computed(() => `${p.value}-input`);
  const base = computed(() => `${p.value}-otp-input`);
  const autoId = `otp-${useId()}`;
  const baseId = computed(() => props.id ?? autoId);
  const descId = computed(() => fieldMessageId(props, baseId.value));

  const fieldRefs = ref<HTMLInputElement[]>([]);

  const digits = computed(() => {
    const arr = props.modelValue.split('');
    return Array.from({ length: props.length }, (_, i) => arr[i] ?? '');
  });

  function setRef(el: unknown, i: number) {
    if (el) fieldRefs.value[i] = el as HTMLInputElement;
  }

  const focusField = (index: number) =>
    nextTick(() => fieldRefs.value[Math.min(index, props.length - 1)]?.focus());

  /**
   * A phone or a password manager writes the whole code in one box, so a box
   * takes more than one digit and hands them on.
   */
  function handleInput(index: number, event: Event) {
    const input = event.target as HTMLInputElement;
    const before = digits.value[index]!;
    let typed = input.value.replace(/\D/g, '');
    // Typing in a filled box replaces its digit.
    if (before && typed.length === 2) typed = typed.replace(before, '');

    const start = typed.length >= props.length ? 0 : index;
    const next = [...digits.value];
    if (typed) next.splice(start, typed.length, ...typed);
    else next[index] = '';
    next.length = props.length;

    // Vue leaves the box alone when its digit is the same as before.
    input.value = next[index]!;
    emit('update:modelValue', next.join(''));
    if (typed) focusField(start + typed.length);
  }

  function handleKeydown(e: Event, index: number) {
    const ke = e as { key?: string };
    if (ke.key === 'Backspace' && !digits.value[index] && index > 0) {
      e.preventDefault();
      const arr = [...digits.value];
      arr[index - 1] = '';
      emit('update:modelValue', arr.join(''));
      focusField(index - 1);
    }
  }

  function handlePaste(e: Event) {
    const ce = e as { clipboardData?: { getData: (t: string) => string } };
    e.preventDefault();
    const pasted = (ce.clipboardData?.getData('text') ?? '')
      .replace(/\D/g, '')
      .slice(0, props.length);
    emit('update:modelValue', pasted);
    focusField(pasted.length);
  }
</script>

<template>
  <div :class="`${inputBase}-field`">
    <label v-if="label" :for="`${baseId}-0`" :class="`${inputBase}-label`">
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <FieldMessage :id="descId" :help-text="helpText" :error-text="errorText" />

    <div
      :class="[base, { [`${base}--${size}`]: size !== 'md' }]"
      role="group"
      :aria-label="label"
      :aria-describedby="descId"
      @focusin="onFocusin"
      @focusout="onFocusout"
    >
      <input
        v-for="(digit, i) in digits"
        :key="i"
        :ref="(el: unknown) => setRef(el, i)"
        :id="`${baseId}-${i}`"
        :class="[
          `${base}__field`,
          {
            [`${base}__field--filled`]: !!digit,
            [`${base}__field--error`]: !!errorText,
          },
        ]"
        type="text"
        inputmode="numeric"
        pattern="[0-9]*"
        :value="digit"
        :aria-label="digitLabel(i + 1, length)"
        :aria-invalid="errorText ? 'true' : undefined"
        :disabled="disabled"
        :required="required"
        :aria-required="required || undefined"
        autocomplete="one-time-code"
        @input="handleInput(i, $event)"
        @keydown="handleKeydown($event, i)"
        @paste="handlePaste"
      />
      <input
        v-if="name"
        type="hidden"
        :name="name"
        :value="modelValue"
        :disabled="disabled"
      />
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-otp-input {
    display: flex;
    gap: tokens.space('sm');

    &__field {
      width: 3rem;
      height: 3rem;
      text-align: center;
      font-size: tokens.font-size('xl');
      font-weight: tokens.font-weight('semibold');
      font-family: tokens.font-family('mono');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
      background: tokens.color('background');
      color: tokens.color('text');
      transition:
        border-color tokens.duration('fast') tokens.ease('ease'),
        box-shadow tokens.duration('fast') tokens.ease('ease');

      &:focus {
        outline: none;
        border-color: tokens.color('primary');
        box-shadow: 0 0 0 3px tokens.color('focus-ring');
      }

      &--filled {
        border-color: tokens.color('primary');
        background: color-mix(
          in srgb,
          #{tokens.color('primary')} 4%,
          #{tokens.color('background')}
        );
      }

      &--error {
        border-color: tokens.color('error');

        &:focus {
          border-color: tokens.color('error');
          box-shadow: 0 0 0 3px
            color-mix(in srgb, #{tokens.color('error')} 70%, transparent);
        }
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }

    &--sm &__field {
      width: 2.25rem;
      height: 2.25rem;
      font-size: tokens.font-size('base');
    }

    &--lg &__field {
      width: 3.75rem;
      height: 3.75rem;
      font-size: tokens.font-size('2xl');
    }
  }
</style>
