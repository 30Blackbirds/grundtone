<script setup lang="ts">
  import { computed, ref, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../Icon';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import { useControlFocus } from '../../composables/useControlFocus';
  import type { PasswordInputProps } from './types';
  import { RequiredMark } from '../Input/RequiredMark';

  const props = withDefaults(defineProps<PasswordInputProps>(), {
    modelValue: '',
    size: 'md',
    required: false,
    disabled: false,
    autocomplete: 'current-password',
    showLabel: 'Show',
    hideLabel: 'Hide',
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  const { onFocusin, onFocusout } = useControlFocus(emit);

  defineOptions({ inheritAttrs: false });
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();

  const p = computed(() => getClassPrefix());
  const inputBase = computed(() => `${p.value}-input`);
  const base = computed(() => `${p.value}-password-input`);
  const autoId = `password-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);
  const descId = computed(() =>
    props.errorText || props.helpText ? `${inputId.value}-desc` : undefined,
  );

  const showPassword = ref(false);

  function handleInput(e: Event) {
    emit('update:modelValue', (e.target as HTMLInputElement).value);
  }

  function toggleVisibility() {
    showPassword.value = !showPassword.value;
  }
</script>

<template>
  <div
    :class="`${inputBase}-field`"
    v-bind="frameAttrs()"
    @focusin="onFocusin"
    @focusout="onFocusout"
  >
    <label v-if="label" :for="inputId" :class="`${inputBase}-label`">
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <p v-if="helpText && !errorText" :id="descId" :class="`${inputBase}-hint`">
      {{ helpText }}
    </p>
    <p v-if="errorText" :id="descId" :class="`${inputBase}-error`" role="alert">
      {{ errorText }}
    </p>

    <!-- tabindex: Safari does not focus a button on click, and focus would leave
         the field. -->
    <div :class="base" tabindex="-1">
      <input
        spellcheck="false"
        autocapitalize="off"
        v-bind="controlAttrs()"
        :id="inputId"
        :type="showPassword ? 'text' : 'password'"
        :class="[
          inputBase,
          `${inputBase}--${size}`,
          { [`${inputBase}--error`]: !!errorText },
        ]"
        :value="modelValue"
        :disabled="disabled"
        :required="required"
        :name="name"
        :autocomplete="autocomplete"
        :aria-invalid="invalid(!!errorText, 'false')"
        :aria-describedby="describedBy(descId)"
        :aria-required="required"
        @input="handleInput"
      />
      <button
        type="button"
        :class="`${base}__toggle`"
        :aria-label="showPassword ? hideLabel : showLabel"
        @click="toggleVisibility"
      >
        <GTIcon :name="showPassword ? 'eye-off' : 'eye'" size="sm" />
      </button>
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-password-input {
    position: relative;

    // Only holds focus after a click in Safari, not a stop for Tab.
    &:focus {
      outline: none;
    }

    &__toggle {
      position: absolute;
      right: 1px;
      top: 1px;
      bottom: 1px;
      display: flex;
      align-items: center;
      padding: 0 tokens.space('sm');
      background: tokens.color('background');
      border: none;
      border-left: 1px solid tokens.color('border-medium');
      border-radius: 0 tokens.radius('md') tokens.radius('md') 0;
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('medium');
      cursor: pointer;
      transition: color tokens.duration('fast') tokens.ease('ease');

      &:hover {
        color: tokens.color('text');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }
    }

    .#{$prefix}-input {
      padding-right: 4rem;
    }
  }
</style>
