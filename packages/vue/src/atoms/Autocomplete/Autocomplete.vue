<script setup lang="ts">
  import {
    computed,
    nextTick,
    onUnmounted,
    ref,
    useAttrs,
    useId,
    useSlots,
    watch,
  } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import type { AutocompleteProps, AutocompleteSuggestion } from './types';
  import { FieldMessage, fieldMessageId } from '../Input/FieldMessage';
  import { RequiredMark } from '../Input/RequiredMark';
  import { GTButton } from '../Button';
  import { MarkedText } from './MarkedText';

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
    clearable: false,
    clearLabel: 'Clear',
    mark: undefined,
    failed: false,
    failedText: 'The search failed',
    retryText: 'Try again',
    noResultsText: 'No results',
    loadingText: 'Searching…',
    name: undefined,
    id: undefined,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    search: [query: string];
    select: [suggestion: AutocompleteSuggestion];
    /** The field was emptied with its button */
    clear: [];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  defineSlots<{
    /** One suggestion in the list. Default its label and description */
    suggestion?: (props: { suggestion: AutocompleteSuggestion }) => unknown;
    /** What the clear button shows. Default a cross */
    clear?: () => unknown;
    /** Under the list, such as how many there are. Read out when it changes */
    foot?: () => unknown;
  }>();

  defineOptions({ inheritAttrs: false });
  const attrs = useAttrs();
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-autocomplete`);
  const inputBase = computed(() => `${p.value}-input`);

  const autoId = `autocomplete-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);
  const listboxId = computed(() => `${inputId.value}-listbox`);
  const descriptionId = computed(() => fieldMessageId(props, inputId.value));

  const isOpen = ref(false);
  const activeIndex = ref(-1);
  const inputRef = ref<HTMLInputElement | null>(null);

  const slots = useSlots();
  /** The dropdown holds more than the list. Not computed: slots are not reactive. */
  const hasFoot = () => props.failed || !!slots.foot;

  const showDropdown = computed(
    () => isOpen.value && props.modelValue.length >= props.minChars,
  );

  /** What can be chosen; empty while the list says something else. */
  const options = computed(() =>
    props.failed || props.loading ? [] : props.suggestions,
  );

  /** Shown in place of the list while there is nothing to choose. */
  const message = computed(() => {
    if (props.failed) return '';
    if (props.loading) return props.loadingText;
    return props.suggestions.length ? '' : props.noResultsText;
  });

  /** A list without options is not a list to a screen reader. */
  const hasList = computed(
    () => showDropdown.value && !props.failed && !message.value,
  );

  const activeDescendant = computed(() =>
    showDropdown.value && options.value[activeIndex.value]
      ? `${inputId.value}-opt-${activeIndex.value}`
      : undefined,
  );

  /** Where a list starts: at none, or at the first with `autoHighlight`. */
  const firstIndex = () =>
    props.autoHighlight && options.value.length ? 0 : -1;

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
          options.value.length - 1,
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
        if (props.failed) retry();
        else if (options.value[activeIndex.value])
          handleSelect(options.value[activeIndex.value]!);
        break;
      case 'Escape':
        // Closes the list only, not a modal around the field.
        event.stopPropagation();
        isOpen.value = false;
        activeIndex.value = -1;
        break;
    }
  }

  function retry() {
    inputRef.value?.focus();
    emit('search', props.modelValue);
  }

  function clear() {
    emit('update:modelValue', '');
    emit('search', '');
    emit('clear');
    inputRef.value?.focus();
  }

  const frameRef = ref<HTMLElement | null>(null);
  /** Focus moves between the input and the buttons that belong to it. */
  const staysInside = (event: FocusEvent) =>
    !!event.relatedTarget &&
    !!frameRef.value?.contains(event.relatedTarget as Node);

  function handleFocus(event: FocusEvent) {
    if (staysInside(event)) return;
    emit('focus', event);
    if (props.modelValue.length >= props.minChars) open();
  }

  /** Closed by Escape or a choice, with focus still in the field. */
  function handleClick() {
    if (!isOpen.value && props.modelValue.length >= props.minChars) open();
  }

  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  // Not before unmount: removing a field with focus can send blur.
  onUnmounted(() => clearTimeout(closeTimer));

  function handleBlur(event: FocusEvent) {
    if (staysInside(event)) return;
    emit('blur', event);
    // Delay to allow click on option
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (frameRef.value?.contains(document.activeElement)) return;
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
  watch(options, () => {
    activeIndex.value = firstIndex();
  });
</script>

<template>
  <div :class="[base, `${inputBase}-field`]" v-bind="frameAttrs()">
    <label v-if="label" :for="inputId" :class="`${inputBase}-label`">
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <FieldMessage
      :id="descriptionId"
      :help-text="helpText"
      :error-text="errorText"
      :help-class="`${inputBase}-help`"
    />

    <div ref="frameRef" style="position: relative">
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
          {
            [`${inputBase}--error`]: !!errorText,
            [`${base}__input--clearable`]: clearable,
          },
        ]"
        :value="modelValue"
        :placeholder="placeholder"
        :name="name"
        :disabled="disabled"
        :required="required"
        :aria-invalid="invalid(!!errorText)"
        :aria-describedby="describedBy(descriptionId)"
        :aria-required="required || (attrs['aria-required'] as never)"
        :aria-expanded="hasList"
        :aria-controls="hasList ? listboxId : undefined"
        :aria-activedescendant="activeDescendant"
        aria-autocomplete="list"
        @input="handleInput"
        @click="handleClick"
        @keydown="handleKeydown"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      <button
        v-if="clearable && modelValue && !disabled"
        type="button"
        :class="`${base}__clear`"
        :aria-label="clearLabel"
        @mousedown.prevent
        @click="clear"
        @blur="handleBlur"
      >
        <slot name="clear">&times;</slot>
      </button>

      <!-- The foot is not a part of the list, which may only hold suggestions. -->
      <div
        v-if="showDropdown"
        :class="{ [`${base}__dropdown`]: hasFoot() || message }"
      >
        <!-- Hidden: the status region below reads it. -->
        <div
          v-if="message"
          :class="loading ? `${base}__loading` : `${base}__empty`"
          aria-hidden="true"
        >
          {{ message }}
        </div>
        <ul
          v-else-if="!failed"
          :id="listboxId"
          :class="hasFoot() ? `${base}__list` : `${base}__dropdown`"
          role="listbox"
        >
          <li
            v-for="(suggestion, index) in suggestions"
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
                <MarkedText :text="suggestion.label" :match="mark" />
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
        <div v-else :class="`${base}__failed`">
          <span role="alert">{{ failedText }}</span>
          <GTButton
            type="button"
            variant="link"
            size="sm"
            @mousedown.prevent
            @click="retry"
            @blur="handleBlur"
          >
            {{ retryText }}
          </GTButton>
        </div>
        <div
          v-if="$slots.foot && !failed"
          :class="`${base}__foot`"
          role="status"
        >
          <slot name="foot" />
        </div>
      </div>
      <!-- There from the start, so that its text is read when it changes. -->
      <div class="sr-only" role="status">
        {{ showDropdown ? message : '' }}
      </div>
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

    // The list scrolls, and what is under it stays in view.
    &__dropdown:has(> &__list) {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    &__list {
      flex: 1;
      min-height: 0;
      margin: 0;
      padding: 0;
      overflow-y: auto;
      list-style: none;
    }

    &__foot,
    &__failed {
      padding: tokens.space('sm') tokens.space('md');
      font-size: tokens.font-size('sm');
      color: tokens.color('text');
    }

    &__foot {
      border-top: 1px solid tokens.color('border-medium');
    }

    &__foot:empty {
      display: none;
    }

    &__failed {
      display: flex;
      flex-wrap: wrap;
      gap: tokens.space('xs') tokens.space('md');
      align-items: center;
      justify-content: space-between;
    }

    &__input--clearable {
      padding-inline-end: 2.5rem;
    }

    &__clear {
      position: absolute;
      inset-block: 0;
      inset-inline-end: tokens.space('xs');
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      margin-block: auto;
      padding: 0;
      font-size: tokens.font-size('lg');
      line-height: 1;
      color: tokens.color('text');
      background: transparent;
      border: 0;
      border-radius: tokens.radius('sm');
      cursor: pointer;

      &:hover {
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }
    }

    // Not by colour, which the active row changes.
    mark {
      font-weight: tokens.font-weight('bold');
      color: inherit;
      text-decoration: underline;
      background: none;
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

    // The colour of its row, also where a theme fills the active one.
    &__option--active &__option-description {
      color: inherit;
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
