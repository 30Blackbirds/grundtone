<script setup lang="ts">
  import { computed, nextTick, ref, useAttrs, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTTag } from '../../atoms/Tag';
  import type { AutocompleteSuggestion } from '../../atoms/Autocomplete/types';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import {
    useControlFocus,
    type ControlFocusEmit,
  } from '../../composables/useControlFocus';
  import type { TagInputProps } from './types';
  import { RequiredMark } from '../../atoms/Input/RequiredMark';

  const props = withDefaults(defineProps<TagInputProps>(), {
    modelValue: () => [],
    text: undefined,
    validate: undefined,
    max: undefined,
    separator: () => /[,;\t\r\n]+/,
    suggestions: () => [],
    label: undefined,
    helpText: undefined,
    errorText: undefined,
    placeholder: undefined,
    required: false,
    disabled: false,
    size: 'md',
    shape: 'pill',
    name: undefined,
    id: undefined,
    removeLabel: (value: string) => `Remove ${value}`,
    addedText: (values: string[]) => `Added ${values.join(', ')}`,
    removedText: (value: string) => `Removed ${value}`,
    duplicateText: (value: string) => `${value} is already added`,
    maxText: (max: number) => `At most ${max}`,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: string[]];
    'update:text': [value: string];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  defineOptions({ inheritAttrs: false });
  const attrs = useAttrs();
  const { frameAttrs, controlAttrs, describedBy, invalid } = useControlAttrs();
  const formId = () => attrs.form as string | undefined;
  /** The tags and the suggestions have the same name as the input. */
  const listName = () => ({
    'aria-label': (attrs['aria-label'] as string | undefined) ?? props.label,
    'aria-labelledby': attrs['aria-labelledby'] as string | undefined,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-tag-input`);
  const inputBase = computed(() => `${p.value}-input`);
  const listBase = computed(() => `${p.value}-autocomplete`);

  const autoId = `tag-input-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);
  const descId = computed(() => `${inputId.value}-desc`);
  const listboxId = computed(() => `${inputId.value}-listbox`);

  const rootRef = ref<HTMLElement | null>(null);
  const inputRef = ref<HTMLInputElement | null>(null);
  const text = ref(props.text ?? '');
  const ownErrors = ref<string[]>([]);
  const status = ref('');

  watch(
    () => props.text,
    value => {
      if (value === undefined || value === text.value) return;
      text.value = value;
      ownErrors.value = [];
    },
  );
  watch(text, value => emit('update:text', value));

  const errors = computed(() =>
    props.errorText ? [props.errorText] : ownErrors.value,
  );
  const described = computed(() => errors.value.length > 0 || !!props.helpText);

  // ── Adding and removing ──────────────────────────────────────────────────

  function split(value: string): string[] {
    return value
      .split(props.separator)
      .map(part => part.trim())
      .filter(Boolean);
  }

  /** Adds what is right. What is wrong stays in the field with its error. */
  function add(values: string[]) {
    const added: string[] = [];
    const refused: string[] = [];
    const found = new Set<string>();
    let said = '';
    for (const value of values) {
      if (props.modelValue.includes(value) || added.includes(value)) {
        said = props.duplicateText(value);
        continue;
      }
      const count = props.modelValue.length + added.length;
      const error =
        props.validate?.(value) ||
        (props.max !== undefined && count >= props.max
          ? props.maxText(props.max)
          : undefined);
      if (error) {
        refused.push(value);
        found.add(error);
      } else added.push(value);
    }
    text.value = refused.join(', ');
    ownErrors.value = [...found];
    status.value = added.length ? props.addedText(added) : said;
    closeList();
    if (added.length)
      emit('update:modelValue', [...props.modelValue, ...added]);
  }

  function remove(index: number) {
    const value = props.modelValue[index]!;
    // A value less can make room for what was refused.
    ownErrors.value = [];
    status.value = props.removedText(value);
    emit(
      'update:modelValue',
      props.modelValue.filter((_, i) => i !== index),
    );
  }

  /**
   * The button goes away with its tag: on to the next one, or the input. Before
   * the tag is gone, or the browser says that the field is left.
   */
  function handleDismiss(index: number) {
    const buttons = rootRef.value?.querySelectorAll<HTMLElement>('li button');
    (buttons?.[index + 1] ?? inputRef.value)?.focus();
    remove(index);
  }

  // ── Suggestions ──────────────────────────────────────────────────────────

  const listOpen = ref(false);
  const activeIndex = ref(-1);
  const matches = computed(() => {
    const query = text.value.trim().toLowerCase();
    if (!query) return [];
    return props.suggestions.filter(
      ({ value, label }) =>
        !props.modelValue.includes(value) &&
        (value.toLowerCase().includes(query) ||
          label.toLowerCase().includes(query)),
    );
  });
  const expanded = computed(() => listOpen.value && matches.value.length > 0);
  const optionId = (index: number) => `${inputId.value}-opt-${index}`;

  function closeList() {
    listOpen.value = false;
    activeIndex.value = -1;
  }

  function moveActive(step: 1 | -1) {
    const last = matches.value.length - 1;
    activeIndex.value = Math.min(Math.max(activeIndex.value + step, -1), last);
    void nextTick(() =>
      document
        .getElementById(optionId(activeIndex.value))
        ?.scrollIntoView?.({ block: 'nearest' }),
    );
  }

  const choose = (suggestion: AutocompleteSuggestion) =>
    add([suggestion.value]);

  // ── The input ────────────────────────────────────────────────────────────

  const parts = (value: string) => value.split(props.separator).length;

  function handleInput(event: Event) {
    const { value } = event.target as HTMLInputElement;
    // Only a new separator adds. Refused values stay with theirs between them,
    // and must not be added half-way while they are being put right.
    const separated = parts(value) > parts(text.value);
    text.value = value;
    ownErrors.value = [];
    activeIndex.value = -1;
    listOpen.value = true;
    if (separated) add(split(value));
  }

  // A text input drops the new lines of what is pasted, and with them the
  // border between two values.
  function handlePaste(event: ClipboardEvent) {
    const pasted = event.clipboardData?.getData('text') ?? '';
    const input = inputRef.value;
    if (!input || parts(pasted) < 2) return;
    event.preventDefault();
    const { value, selectionStart, selectionEnd } = input;
    const end = selectionEnd ?? value.length;
    add(
      split(value.slice(0, selectionStart ?? end) + pasted + value.slice(end)),
    );
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.isComposing) return;
    switch (event.key) {
      case 'Enter':
        // An empty field leaves Enter to the form.
        if (!text.value.trim()) return;
        event.preventDefault();
        if (expanded.value && activeIndex.value >= 0)
          choose(matches.value[activeIndex.value]!);
        else add(split(text.value));
        break;
      case 'Backspace':
        // Not while the key is held down: that would empty the whole field.
        if (!text.value && !event.repeat && props.modelValue.length)
          remove(props.modelValue.length - 1);
        break;
      case 'ArrowDown':
      case 'ArrowUp':
        if (!matches.value.length) return;
        event.preventDefault();
        listOpen.value = true;
        moveActive(event.key === 'ArrowDown' ? 1 : -1);
        break;
      case 'Escape':
        if (!expanded.value) return;
        // Closes the list only, not a modal around the field.
        event.stopPropagation();
        closeList();
        break;
    }
  }

  // What is typed counts when the field is left, so that it is not lost on the
  // way to the save button.
  const emitFocus: ControlFocusEmit = (name: 'focus' | 'blur', event) => {
    if (name === 'focus') return emit('focus', event);
    if (text.value.trim()) add(split(text.value));
    closeList();
    emit('blur', event);
  };
  const { onFocusin, onFocusout } = useControlFocus(emitFocus);
</script>

<template>
  <div
    ref="rootRef"
    :class="`${inputBase}-field`"
    v-bind="frameAttrs()"
    @focusin="onFocusin"
    @focusout="onFocusout"
  >
    <label v-if="label" :for="inputId" :class="`${inputBase}-label`">
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <div
      v-if="errors.length"
      :id="descId"
      :class="`${inputBase}-error`"
      role="alert"
    >
      <div v-for="error in errors" :key="error">{{ error }}</div>
    </div>
    <p v-else-if="helpText" :id="descId" :class="`${inputBase}-hint`">
      {{ helpText }}
    </p>

    <!-- tabindex: Safari does not focus a button on click, and focus would leave
         the field. -->
    <div
      :class="[
        base,
        `${base}--${size}`,
        {
          [`${base}--error`]: errors.length,
          [`${base}--disabled`]: disabled,
        },
      ]"
      tabindex="-1"
      @click.self="inputRef?.focus()"
    >
      <!-- role: Safari does not read a list without markers as one. -->
      <ul
        v-if="modelValue.length"
        :class="`${base}__list`"
        role="list"
        v-bind="listName()"
      >
        <li v-for="(value, i) in modelValue" :key="value">
          <GTTag
            :label="value"
            :class="`${base}__tag`"
            :shape="shape"
            size="sm"
            dismissible
            :disabled="disabled"
            :remove-label="removeLabel"
            :tabindex="undefined"
            @dismiss="handleDismiss(i)"
          />
          <input
            v-if="name"
            type="hidden"
            :name="name"
            :value="value"
            :form="formId()"
          />
        </li>
      </ul>

      <input
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        v-bind="controlAttrs()"
        :id="inputId"
        ref="inputRef"
        :class="`${base}__input`"
        type="text"
        :value="text"
        :placeholder="modelValue.length ? undefined : placeholder"
        :disabled="disabled"
        :required="required && !modelValue.length"
        :aria-required="required || undefined"
        :aria-invalid="invalid(errors.length > 0)"
        :aria-describedby="describedBy(described ? descId : undefined)"
        :role="suggestions.length ? 'combobox' : undefined"
        :aria-autocomplete="suggestions.length ? 'list' : undefined"
        :aria-expanded="suggestions.length ? expanded : undefined"
        :aria-controls="expanded ? listboxId : undefined"
        :aria-activedescendant="
          expanded && activeIndex >= 0 ? optionId(activeIndex) : undefined
        "
        @input="handleInput"
        @paste="handlePaste"
        @keydown="handleKeydown"
      />

      <ul
        v-if="expanded"
        :id="listboxId"
        :class="`${listBase}__dropdown`"
        role="listbox"
        v-bind="listName()"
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
        >
          <span :class="`${listBase}__option-label`">
            {{ suggestion.label }}
          </span>
          <span
            v-if="suggestion.description"
            :class="`${listBase}__option-description`"
          >
            {{ suggestion.description }}
          </span>
        </li>
      </ul>

      <!-- Inside the frame, which holds it in place. -->
      <span class="sr-only" role="status">{{ status }}</span>
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  // Looks like GTInput, with the tags and the input inside the frame.
  .#{$prefix}-tag-input {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: tokens.space('xs');
    border: 1px solid tokens.color('border-medium');
    border-radius: tokens.radius('md');
    background-color: tokens.color('background');
    color: tokens.color('text');
    font-family: tokens.font-family('base');
    cursor: text;
    transition:
      border-color tokens.duration('fast') tokens.ease('ease-out'),
      box-shadow tokens.duration('fast') tokens.ease('ease-out');

    &:focus {
      outline: none;
    }

    &:has(> .#{$prefix}-tag-input__input:focus) {
      border-color: tokens.color('primary');
      box-shadow: 0 0 0 3px tokens.color('focus-ring');
    }

    &--sm {
      padding: tokens.space('xs') tokens.space('sm');
      font-size: tokens.font-size('sm');
    }

    &--md {
      padding: tokens.space('sm') tokens.space('md');
      font-size: tokens.font-size('base');
    }

    &--lg {
      padding: tokens.space('md') tokens.space('xl');
      font-size: tokens.font-size('lg');
    }

    &--error,
    &--error:has(> .#{$prefix}-tag-input__input:focus) {
      border-color: tokens.color('error');
    }

    &--disabled {
      opacity: 0.5;
      cursor: not-allowed;
      background-color: tokens.color('surface-alt');
    }

    // The tags wrap in one line with the input.
    &__list {
      display: contents;
      list-style: none;

      > li {
        display: flex;
        min-width: 0;
        max-width: 100%;
        margin: 0;
      }
    }

    // Only its remove button can be pressed. A long value breaks.
    &__tag {
      min-width: 0;
      cursor: default;
      white-space: normal;
      overflow-wrap: anywhere;

      &:hover {
        background: tokens.color('background');
      }

      // The cross is small; a finger gets 25px.
      .#{$prefix}-tag__dismiss {
        position: relative;

        &::after {
          content: '';
          position: absolute;
          inset: -5px;
        }
      }
    }

    &__input {
      flex: 1 1 6ch;
      // An input is some 20 letters wide by itself, too much for a narrow page.
      width: 0;
      min-width: 6ch;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;

      &:focus {
        outline: none;
      }

      &::placeholder {
        color: tokens.color('text-placeholder');
        opacity: 1;
      }

      &:disabled {
        cursor: inherit;
      }
    }
  }
</style>
