<script setup lang="ts">
  import { computed, nextTick, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import { visibleEdges } from '../../composables/visibleEdges';
  import type { AutocompleteSuggestion } from '../Autocomplete/types';
  import type { TextareaProps } from './types';
  import { RequiredMark } from '../Input/RequiredMark';

  const props = withDefaults(defineProps<TextareaProps>(), {
    modelValue: '',
    rows: 4,
    disabled: false,
    readonly: false,
    required: false,
    block: false,
    maxChars: undefined,
    counterText: (remaining: number) =>
      `${remaining} ${remaining === 1 ? 'character' : 'characters'} remaining`,
    overLimitText: (over: number) =>
      `${over} ${over === 1 ? 'character' : 'characters'} over the limit`,
    suggestions: undefined,
    trigger: '@',
    suggestionsLabel: 'Suggestions',
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
    select: [suggestion: AutocompleteSuggestion];
  }>();

  defineSlots<{
    /** One suggestion in the list. Default its label and description */
    suggestion?: (props: { suggestion: AutocompleteSuggestion }) => unknown;
  }>();

  defineOptions({ inheritAttrs: false });
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-input`); // reuse input-field pattern
  const listBase = computed(() => `${p.value}-autocomplete`); // and its list
  const ta = computed(() => `${p.value}-textarea`);

  const autoId = `textarea-${useId()}`;
  const textareaId = computed(() => props.id ?? autoId);
  const descriptionId = computed(() =>
    props.errorText || props.helpText ? `${textareaId.value}-desc` : undefined,
  );

  const charsRemaining = computed(() => {
    if (!props.maxChars) return null;
    return props.maxChars - (props.modelValue?.length ?? 0);
  });

  const isOverLimit = computed(
    () => charsRemaining.value !== null && charsRemaining.value < 0,
  );

  function handleInput(event: Event) {
    emit('update:modelValue', (event.target as HTMLInputElement).value);
    readCaret();
  }

  // ── Suggestions ──────────────────────────────────────────────────────────

  const textareaRef = ref<HTMLTextAreaElement | null>(null);
  /** Where the cursor is; null when the field does not have the focus. */
  const caret = ref<number | null>(null);
  /** The text before the cursor when Escape closed the list. */
  const closedAt = ref<string | null>(null);
  const activeIndex = ref(0);

  function readCaret() {
    caret.value = textareaRef.value?.selectionStart ?? null;
  }

  const before = computed(() => props.modelValue.slice(0, caret.value ?? 0));

  /** Where the word that searches starts, or -1. Not in a mail address. */
  const queryStart = computed(() => {
    if (!props.trigger || props.readonly || closedAt.value === before.value)
      return -1;
    const at = before.value.lastIndexOf(props.trigger);
    if (at < 0 || /[\p{L}\p{N}]$/u.test(before.value.slice(0, at))) return -1;
    const start = at + props.trigger.length;
    return /\s/.test(before.value.slice(start)) ? -1 : start;
  });

  const matches = computed(() => {
    if (!props.suggestions || queryStart.value < 0) return [];
    const query = before.value.slice(queryStart.value).toLowerCase();
    return props.suggestions.filter(({ label }) =>
      label
        .toLowerCase()
        .split(/\s+/)
        .some(word => word.startsWith(query)),
    );
  });

  const listboxId = computed(() => `${textareaId.value}-listbox`);
  const optionId = (index: number) => `${textareaId.value}-opt-${index}`;

  // Another word searched for starts from the top; a new array alone does not.
  watch(
    () => matches.value.map(({ value }) => value).join('\n'),
    () => (activeIndex.value = 0),
    { flush: 'sync' },
  );

  const listRef = ref<HTMLElement | null>(null);
  /** Where the open list is: the style of it, and whether it is above. */
  const placed = ref<{ above: boolean; style: Record<string, string> }>();
  /** Less room than this, in px, is no use: the page scrolls to the list. */
  const LEAST = 80;

  /** Below the text area, or above when it only fits there or fits better. */
  function placeList() {
    const area = textareaRef.value;
    const list = listRef.value;
    if (!area || !list) return;
    const rect = area.getBoundingClientRect();
    const edges = visibleEdges(area);
    const gap = list.getBoundingClientRect().top - rect.bottom;
    const below = edges.bottom - rect.bottom - 2 * gap;
    const above = rect.top - edges.top - 2 * gap;
    const up = below < list.offsetHeight && above > below && above >= LEAST;
    const room = Math.floor(up ? above : below);
    placed.value = {
      above: up,
      style: {
        ...(up && { bottom: `${area.offsetHeight}px` }),
        ...(room >= LEAST &&
          room < list.offsetHeight && { maxHeight: `${room}px` }),
      },
    };
  }

  watch(
    () => matches.value.length > 0 && optionId(activeIndex.value),
    async id => {
      if (!id) {
        placed.value = undefined;
        return;
      }
      // Once for each time it opens: it does not change sides as it narrows.
      if (!placed.value) {
        placeList();
        await nextTick();
      }
      document.getElementById(id)?.scrollIntoView?.({ block: 'nearest' });
    },
    { flush: 'post' },
  );

  async function choose(suggestion: AutocompleteSuggestion) {
    const start = `${before.value.slice(0, queryStart.value)}${suggestion.label} `;
    // The space that is there already is the one after the word.
    const end = props.modelValue.slice(before.value.length).replace(/^ /, '');
    emit('update:modelValue', start + end);
    emit('select', suggestion);
    await nextTick();
    textareaRef.value?.setSelectionRange(start.length, start.length);
    readCaret();
  }

  function handleKeydown(event: KeyboardEvent) {
    const count = matches.value.length;
    if (!count || event.isComposing) return;
    // Shift+Enter is a new line and Shift+Tab goes back, also with the list open.
    if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey)
      return;
    switch (event.key) {
      case 'ArrowDown':
        activeIndex.value = (activeIndex.value + 1) % count;
        break;
      case 'ArrowUp':
        activeIndex.value = (activeIndex.value - 1 + count) % count;
        break;
      case 'Enter':
      case 'Tab':
        void choose(matches.value[activeIndex.value]!);
        break;
      case 'Escape':
        // Closes the list only, not a modal around the field.
        event.stopPropagation();
        closedAt.value = before.value;
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  function handleFocus(event: FocusEvent) {
    readCaret();
    emit('focus', event);
  }

  function handleBlur(event: FocusEvent) {
    caret.value = null;
    closedAt.value = null;
    emit('blur', event);
  }

  // A text area may not be a `combobox`; as a text box it can have a list.
  const textareaAttrs = () => ({
    ...controlAttrs(),
    ...(props.suggestions && {
      'aria-autocomplete': 'list' as const,
      'aria-haspopup': 'listbox' as const,
      'aria-controls': matches.value.length ? listboxId.value : undefined,
      'aria-activedescendant': matches.value.length
        ? optionId(activeIndex.value)
        : undefined,
    }),
  });
</script>

<template>
  <div
    :class="[`${base}-field`, { [`${base}-field--block`]: block }]"
    v-bind="frameAttrs()"
  >
    <!-- Label -->
    <label v-if="label" :for="textareaId" :class="`${base}-label`">
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <!-- Help text -->
    <p
      v-if="helpText && !errorText"
      :id="descriptionId"
      :class="`${base}-hint`"
    >
      {{ helpText }}
    </p>

    <!-- Error text -->
    <p
      v-if="errorText"
      :id="descriptionId"
      :class="`${base}-error`"
      role="alert"
    >
      {{ errorText }}
    </p>

    <!-- Textarea -->
    <textarea
      v-bind="textareaAttrs()"
      ref="textareaRef"
      :id="textareaId"
      :class="[
        ta,
        {
          [`${ta}--error`]: !!errorText || isOverLimit,
          [`${ta}--disabled`]: disabled,
          [`${ta}--readonly`]: readonly,
        },
      ]"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :name="name"
      :rows="rows"
      :aria-invalid="invalid(!!errorText || isOverLimit, 'false')"
      :aria-describedby="describedBy(descriptionId)"
      :aria-required="required"
      @input="handleInput"
      @keydown="handleKeydown"
      @keyup="readCaret"
      @click="readCaret"
      @focus="handleFocus"
      @blur="handleBlur"
    />

    <!-- Suggestions, over what is below or above the text area -->
    <div
      v-if="matches.length"
      :class="[
        `${ta}-suggestions`,
        { [`${ta}-suggestions--above`]: placed?.above },
      ]"
    >
      <ul
        :id="listboxId"
        ref="listRef"
        :style="placed?.style"
        :class="`${listBase}__dropdown`"
        role="listbox"
        :aria-label="suggestionsLabel"
      >
        <li
          v-for="(suggestion, i) in matches"
          :id="optionId(i)"
          :key="suggestion.value"
          :class="[
            `${listBase}__option`,
            { [`${listBase}__option--active`]: i === activeIndex },
          ]"
          role="option"
          :aria-selected="i === activeIndex"
          @mousedown.prevent="choose(suggestion)"
          @mousemove="activeIndex = i"
        >
          <slot name="suggestion" :suggestion="suggestion">
            <span :class="`${listBase}__option-label`">
              {{ suggestion.label }}
            </span>
            <span
              v-if="suggestion.description"
              :class="`${listBase}__option-description`"
            >
              {{ suggestion.description }}
            </span>
          </slot>
        </li>
      </ul>
    </div>

    <!-- Character count -->
    <p
      v-if="maxChars"
      :class="[`${ta}-count`, { [`${ta}-count--over`]: isOverLimit }]"
      aria-live="polite"
    >
      {{
        isOverLimit
          ? overLimitText(-charsRemaining!, maxChars)
          : counterText(charsRemaining!, maxChars)
      }}
    </p>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-textarea {
    display: block;
    width: 100%;
    border: 1px solid tokens.color('border-medium');
    border-radius: tokens.radius('md');
    background-color: tokens.color('background');
    color: tokens.color('text');
    font-family: tokens.font-family('base');
    font-size: tokens.font-size('base');
    line-height: tokens.line-height('normal');
    padding: tokens.space('sm') tokens.space('md');
    resize: vertical;
    min-height: 6rem;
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

  // Takes no room: the list lies over what is below the text area.
  .#{$prefix}-textarea-suggestions {
    position: relative;
    height: 0;
    margin-top: calc(-1 * #{tokens.space('xs')}); // the gap of the field

    // `bottom` is the height of the text area, set by the component.
    &--above .#{$prefix}-autocomplete__dropdown {
      top: auto;
      margin-top: 0;
      margin-bottom: tokens.space('xs');
    }
  }

  .#{$prefix}-textarea-count {
    font-size: tokens.font-size('sm');
    color: tokens.color('text-secondary');
    margin-top: tokens.space('xs');

    &--over {
      color: tokens.color('error');
      font-weight: tokens.font-weight('semibold');
    }
  }
</style>
