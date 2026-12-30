<script setup lang="ts" generic="T extends ItemPickerItem">
  // GTItemPicker with `compact`: the search box is always there. Not exported.
  import { computed, nextTick, ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTAutocomplete } from '../../atoms/Autocomplete';
  import type { AutocompleteSuggestion } from '../../atoms/Autocomplete/types';
  import { GTTag } from '../../atoms/Tag';
  import type { ItemPickerItem, ItemPickerProps } from './types';

  const props = defineProps<{
    /** The props of the picker, with their defaults */
    picker: ItemPickerProps<T>;
    chosen: T[];
    offered: T[];
    loading: boolean;
    failed: boolean;
    hasRoom: boolean;
    inputId: string;
    labelledby?: string;
    label?: string;
    describedby?: string;
  }>();

  const emit = defineEmits<{
    search: [query: string];
    choose: [item: T];
    remove: [index: number];
  }>();

  defineSlots<{
    suggestion?: (props: { suggestion: T }) => unknown;
    remove?: () => unknown;
    note?: () => unknown;
  }>();

  const base = computed(() => `${getClassPrefix()}-item-picker`);
  const root = ref<HTMLElement | null>(null);

  /** What is typed; none while the box shows the chosen one. */
  const typed = ref<string>();
  const single = computed(() =>
    props.picker.multiple ? undefined : props.chosen[0],
  );
  const text = computed(() => typed.value ?? single.value?.label ?? '');

  const notes = computed(() =>
    props.chosen.flatMap(({ value, label, errorText, helpText }) => {
      const note = errorText || helpText;
      if (!note) return [];
      return {
        value,
        text: props.picker.multiple ? `${label}: ${note}` : note,
        wrong: !!errorText,
      };
    }),
  );
  const wrong = computed(
    () => !!props.picker.errorText || notes.value.some(note => note.wrong),
  );
  const noteId = computed(() => `${props.inputId}-notes`);

  const input = () => root.value?.querySelector<HTMLInputElement>('input');

  function type(value: string) {
    typed.value = value;
  }

  function onFocus() {
    if (typed.value === undefined) emit('search', '');
  }

  /** The text of the chosen one is marked, so that typing replaces it. */
  function onClick(event: MouseEvent) {
    if (typed.value === undefined && event.target === input())
      input()!.select();
  }

  function choose(item: T) {
    typed.value = undefined;
    emit('choose', item);
    void nextTick(() => {
      // Without room for more, the search box is gone.
      (input() ?? tags().pop())?.focus();
      emit('search', '');
    });
  }

  const tags = () =>
    Array.from(
      root.value?.querySelectorAll<HTMLElement>(`.${base.value}__tag button`) ??
        [],
    );

  function remove(index: number) {
    typed.value = undefined;
    emit('remove', index);
    // To the next tag: the search box would open its list over the page.
    void nextTick(() => {
      const left = tags();
      (left[Math.min(index, left.length - 1)] ?? input())?.focus();
    });
  }

  function onEscape(event: KeyboardEvent) {
    if (event.isComposing || typed.value === undefined) return;
    typed.value = undefined;
    // The list opens again with everything, not with what was typed.
    emit('search', '');
  }
</script>

<template>
  <div ref="root" :class="`${base}__compact`">
    <!-- role: Safari does not read a list without markers as one. -->
    <ul
      v-if="picker.multiple && chosen.length"
      :class="`${base}__tags`"
      role="list"
      :aria-label="labelledby ? undefined : label"
      :aria-labelledby="labelledby"
    >
      <li v-for="(item, index) in chosen" :key="item.value">
        <GTTag
          :label="item.label"
          :class="[
            `${base}__tag`,
            { [`${base}__tag--error`]: !!item.errorText },
          ]"
          size="sm"
          :dismissible="!picker.disabled"
          :disabled="picker.disabled"
          :remove-label="picker.removeLabel"
          @dismiss="remove(index)"
        />
      </li>
    </ul>

    <!-- Capture: before the list closes and keeps the key. -->
    <GTAutocomplete
      v-if="!picker.multiple || hasRoom"
      :id="inputId"
      :class="{ [`${base}__box--error`]: wrong }"
      :model-value="text"
      :suggestions="offered"
      :loading="loading"
      :failed="failed"
      :min-chars="0"
      auto-highlight
      :clearable="!picker.multiple"
      :clear-label="
        single ? picker.removeLabel!(single.label) : picker.clearLabel
      "
      :mark="picker.markMatch ? typed : undefined"
      :disabled="picker.disabled"
      :required="picker.required && !chosen.length"
      :aria-required="picker.required || undefined"
      :placeholder="picker.searchLabel"
      :aria-label="labelledby ? undefined : (label ?? picker.searchLabel)"
      :aria-labelledby="labelledby"
      :aria-describedby="
        [describedby, notes.length ? noteId : undefined]
          .filter(Boolean)
          .join(' ') || undefined
      "
      :aria-invalid="wrong || undefined"
      :no-results-text="picker.noResultsText"
      :loading-text="picker.loadingText"
      :failed-text="picker.failedText"
      :retry-text="picker.retryText"
      @update:model-value="type"
      @search="emit('search', $event)"
      @select="choose($event as T)"
      @clear="single ? remove(0) : (typed = undefined)"
      @focus="onFocus"
      @blur="typed = undefined"
      @click="onClick"
      @keydown.esc.capture="onEscape"
    >
      <template
        v-if="$slots.suggestion"
        #suggestion="{ suggestion }: { suggestion: AutocompleteSuggestion }"
      >
        <slot name="suggestion" :suggestion="suggestion as T" />
      </template>
      <template v-if="$slots.remove" #clear><slot name="remove" /></template>
      <template v-if="$slots.note" #foot><slot name="note" /></template>
    </GTAutocomplete>

    <div v-if="notes.length" :id="noteId">
      <p
        v-for="note in notes"
        :key="note.value"
        :class="[`${base}__note`, { [`${base}__note--error`]: note.wrong }]"
      >
        {{ note.text }}
      </p>
    </div>
  </div>
</template>
