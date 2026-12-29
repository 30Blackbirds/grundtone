<script setup lang="ts">
  import { computed, nextTick, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import type { AutocompleteProps, AutocompleteSuggestion } from './types';
  import { RequiredMark } from '../Input/RequiredMark';

  const props = withDefaults(defineProps<AutocompleteProps>(), {
    modelValue: '',
    suggestions: () => [],
    size: 'md',
    placeholder: undefined,
    label: undefined,
    helpText: undefined,
    errorText: undefined,
    required: false,
    disabled: false,
    loading: false,
    minChars: 2,
    autoHighlight: false,
    noResultsText: 'No results',
    loadingText: 'Searching…',
    name: undefined,
    id: undefined,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    search: [query: string];
    select: [suggestion: AutocompleteSuggestion];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  defineSlots<{
    /** One suggestion in the list. Default its label and description */
    suggestion?: (props: { suggestion: AutocompleteSuggestion }) => unknown;
  }>();

  defineOptions({ inheritAttrs: false });
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-autocomplete`);
  const inputBase = computed(() => `${p.value}-input`);

  const autoId = `autocomplete-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);
  const listboxId = computed(() => `${inputId.value}-listbox`);
  const descriptionId = computed(() =>
    props.errorText || props.helpText ? `${inputId.value}-desc` : undefined,
  );

  const isOpen = ref(false);
  const activeIndex = ref(-1);
  const inputRef = ref<HTMLInputElement | null>(null);

  const showDropdown = computed(
    () => isOpen.value && props.modelValue.length >= props.minChars,
  );

  const activeDescendant = computed(() =>
    activeIndex.value >= 0
      ? `${inputId.value}-opt-${activeIndex.value}`
      : undefined,
  );

  /** Where a list starts: at none, or at the first with `autoHighlight`. */
  const firstIndex = () =>
    props.autoHighlight && !props.loading && props.suggestions.length ? 0 : -1;

  function open() {
    isOpen.value = true;
    activeIndex.value = firstIndex();
  }

  function handleInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    emit('update:modelValue', value);
    emit('search', value);
    activeIndex.value = -1;
    isOpen.value = true;
  }

  function handleSelect(suggestion: AutocompleteSuggestion) {
    emit('update:modelValue', suggestion.label);
    emit('select', suggestion);
    isOpen.value = false;
    activeIndex.value = -1;
  }

  function handleKeydown(event: KeyboardEvent) {
    // Enter and the arrows belong to an input method while it is in use.
    if (event.isComposing) return;
    if (!showDropdown.value) {
      // Closed by Escape or a choice: an arrow opens it again.
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      if (props.modelValue.length < props.minChars) return;
      event.preventDefault();
      open();
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        activeIndex.value = Math.min(
          activeIndex.value + 1,
          props.suggestions.length - 1,
        );
        scrollActiveIntoView();
        break;
      case 'ArrowUp':
        event.preventDefault();
        activeIndex.value = Math.max(activeIndex.value - 1, -1);
        scrollActiveIntoView();
        break;
      case 'Enter':
        event.preventDefault();
        if (activeIndex.value >= 0 && props.suggestions[activeIndex.value]) {
          handleSelect(props.suggestions[activeIndex.value]);
        }
        break;
      case 'Escape':
        // Closes the list only, not a modal around the field.
        event.stopPropagation();
        isOpen.value = false;
        activeIndex.value = -1;
        break;
    }
  }

  function handleFocus(event: FocusEvent) {
    emit('focus', event);
    if (props.modelValue.length >= props.minChars) open();
  }

  function handleBlur(event: FocusEvent) {
    emit('blur', event);
    // Delay to allow click on option
    setTimeout(() => {
      isOpen.value = false;
      activeIndex.value = -1;
    }, 200);
  }

  function scrollActiveIntoView() {
    nextTick(() => {
      const el = document.getElementById(
        `${inputId.value}-opt-${activeIndex.value}`,
      );
      el?.scrollIntoView({ block: 'nearest' });
    });
  }

  // Another list starts from the top. With `autoHighlight` also when a search
  // ends without a new list.
  watch([() => props.suggestions, () => props.loading], () => {
    activeIndex.value = firstIndex();
  });
</script>

<template>
  <div :class="[base, `${inputBase}-field`]" v-bind="frameAttrs()">
    <label v-if="label" :for="inputId" :class="`${inputBase}-label`">
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <p
      v-if="errorText"
      :id="descriptionId"
      :class="`${inputBase}-error`"
      role="alert"
    >
      {{ errorText }}
    </p>
    <p v-else-if="helpText" :id="descriptionId" :class="`${inputBase}-help`">
      {{ helpText }}
    </p>

    <div style="position: relative">
      <input
        autocomplete="off"
        v-bind="controlAttrs()"
        ref="inputRef"
        :id="inputId"
        type="text"
        role="combobox"
        :class="[
          `${inputBase}`,
          `${inputBase}--${size}`,
          { [`${inputBase}--error`]: !!errorText },
        ]"
        :value="modelValue"
        :placeholder="placeholder"
        :name="name"
        :disabled="disabled"
        :required="required"
        :aria-invalid="invalid(!!errorText)"
        :aria-describedby="describedBy(descriptionId)"
        :aria-required="required || undefined"
        :aria-expanded="showDropdown"
        :aria-controls="showDropdown ? listboxId : undefined"
        :aria-activedescendant="activeDescendant"
        aria-autocomplete="list"
        @input="handleInput"
        @keydown="handleKeydown"
        @focus="handleFocus"
        @blur="handleBlur"
      />

      <ul
        v-if="showDropdown"
        :id="listboxId"
        :class="`${base}__dropdown`"
        role="listbox"
      >
        <li v-if="loading" :class="`${base}__loading`" role="presentation">
          {{ loadingText }}
        </li>
        <li
          v-else-if="suggestions.length === 0 && modelValue.length >= minChars"
          :class="`${base}__empty`"
          role="presentation"
        >
          {{ noResultsText }}
        </li>
        <li
          v-for="(suggestion, index) in suggestions"
          v-else
          :key="suggestion.value"
          :id="`${inputId}-opt-${index}`"
          :class="[
            `${base}__option`,
            { [`${base}__option--active`]: index === activeIndex },
          ]"
          role="option"
          :aria-selected="index === activeIndex"
          @mousedown.prevent="handleSelect(suggestion)"
        >
          <slot name="suggestion" :suggestion="suggestion">
            <span :class="`${base}__option-label`">
              {{ suggestion.label }}
            </span>
            <span
              v-if="suggestion.description"
              :class="`${base}__option-description`"
            >
              {{ suggestion.description }}
            </span>
          </slot>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-autocomplete {
    position: relative;

    &__dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      z-index: tokens.z-index('dropdown');
      margin-top: tokens.space('xs');
      max-height: 280px;
      overflow-y: auto;
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('lg');
      box-shadow: tokens.shadow('lg');
      list-style: none;
      padding: tokens.space('xs') 0;
    }

    &__option {
      display: flex;
      flex-direction: column;
      gap: 1px;
      padding: tokens.space('sm') tokens.space('md');
      cursor: pointer;
      font-size: tokens.font-size('sm');
      color: tokens.color('text');
      transition: background tokens.duration('fast') tokens.ease('ease-out');

      &:hover,
      &--active {
        background: tokens.color('surface-alt');
      }

      // A bar too, as in GTCommandPalette: not colour alone.
      // --gt-autocomplete-bar is its width, for lists that mark it otherwise.
      &--active {
        color: tokens.color('primary');
        box-shadow: inset
          var(--gt-autocomplete-bar, #{tokens.border-width('thick')}) 0 0
          tokens.color('primary');
      }
    }

    &__option-label {
      font-weight: tokens.font-weight('medium');
    }

    // Text colour, not text-secondary (under 4.5:1 on the dropdown in light mode).
    &__option-description {
      font-size: tokens.font-size('xs');
      color: tokens.color('text');
    }

    &__empty,
    &__loading {
      padding: tokens.space('sm') tokens.space('md');
      font-size: tokens.font-size('sm');
      color: tokens.color('text');
      text-align: center;
    }
  }
</style>
