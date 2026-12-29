<script setup lang="ts" generic="T extends ItemPickerItem">
  import { computed, nextTick, ref, useAttrs, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { getFocusable } from '@grundtone/utils';
  import { GTAutocomplete } from '../../atoms/Autocomplete';
  import type { AutocompleteSuggestion } from '../../atoms/Autocomplete/types';
  import { GTButton } from '../../atoms/Button';
  import { RequiredMark } from '../../atoms/Input/RequiredMark';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import { useControlFocus } from '../../composables/useControlFocus';
  import { GTSortableList } from '../SortableList';
  import type { SortableAnnounceContext, SortableItem } from '../SortableList';
  import ItemPickerRow from './ItemPickerRow.vue';
  import type {
    ItemPickerItem,
    ItemPickerItemSlotProps,
    ItemPickerPanelSlotProps,
    ItemPickerProps,
  } from './types';

  const props = withDefaults(defineProps<ItemPickerProps<T>>(), {
    modelValue: () => [],
    suggestions: () => [],
    multiple: false,
    max: undefined,
    loading: false,
    label: undefined,
    helpText: undefined,
    errorText: undefined,
    required: false,
    disabled: false,
    readonly: false,
    name: undefined,
    id: undefined,
    chooseText: undefined,
    changeText: 'Change',
    cancelText: 'Cancel',
    searchLabel: 'Search',
    noResultsText: 'No results',
    loadingText: 'Searching…',
    emptyText: 'Nothing chosen',
    requiredLabel: 'required',
    changeLabel: (label: string) => `Change ${label}`,
    removeLabel: (label: string) => `Remove ${label}`,
    chosenText: (label: string) => `${label} chosen`,
    removedText: (label: string) => `${label} removed`,
    moveUpLabel: 'Move up',
    moveDownLabel: 'Move down',
    handleLabel: 'Drag to reorder',
    movedText: (label: string, position: number, total: number) =>
      `${label}, moved to position ${position} of ${total}`,
  });

  const emit = defineEmits<{
    'update:modelValue': [items: T[]];
    /** Find suggestions for this text. Empty when the search is opened */
    search: [query: string];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  defineSlots<{
    /** What a chosen item shows. Default its label and description */
    item?: (props: ItemPickerItemSlotProps<T>) => unknown;
    /** One row of what the search found. Default its label and description */
    suggestion?: (props: { suggestion: T }) => unknown;
    /** Under what the search found; `count` is how many are shown. Read out when it changes */
    note?: (props: { count: number }) => unknown;
    /** In place of the search, e.g. tabs with other ways to choose */
    panel?: (props: ItemPickerPanelSlotProps<T>) => unknown;
  }>();

  defineOptions({ inheritAttrs: false });
  const attrs = useAttrs();
  const attr = (name: string) => attrs[name] as string | undefined;
  /** The list of chosen items has the same name as the field. */
  const listName = () => props.label ?? attr('aria-label');
  const { describedBy } = useControlAttrs();
  // The group can have focus itself, so that focus does not leave the field
  // while the button that had it is replaced, or in Safari on a click.
  const { onFocusin, onFocusout } = useControlFocus(emit);

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-item-picker`);
  const inputBase = computed(() => `${p.value}-input`);

  const autoId = `item-picker-${useId()}`;
  const baseId = computed(() => props.id ?? autoId);
  const labelId = computed(() => `${baseId.value}-label`);
  const chooseId = computed(() => `${baseId.value}-choose`);
  const descId = computed(() =>
    props.errorText || props.helpText ? `${baseId.value}-desc` : undefined,
  );

  const root = ref<HTMLElement | null>(null);
  const panel = ref<HTMLElement | null>(null);
  const status = ref('');
  const query = ref('');
  /** The search is open, for the item with this value or for one more. */
  const picking = ref<{ value?: string } | null>(null);

  const locked = computed(() => props.disabled || props.readonly);
  const isOpen = computed(() => !!picking.value && !locked.value);
  const replaced = computed(() =>
    props.modelValue.find(item => item.value === picking.value?.value),
  );
  const hasRoom = computed(
    () =>
      props.modelValue.length < (props.multiple ? (props.max ?? Infinity) : 1),
  );
  const offered = computed(() => {
    const chosen = new Set(props.modelValue.map(item => item.value));
    return props.suggestions.filter(item => !chosen.has(item.value));
  });

  // GTSortableList takes any object; an interface has no index signature.
  const rows = computed(() => props.modelValue as (T & SortableItem)[]);
  const nameOf = (item: SortableItem) => String(item.label);
  const announceMove = ({ text, position, total }: SortableAnnounceContext) =>
    props.movedText(text, position, total);

  const part = (name: 'change' | 'remove' | 'choose', index = 0) =>
    root.value?.querySelectorAll<HTMLElement>(`[data-part="${name}"]`)[index];

  /** Changes what is shown, then moves focus to what `target` finds. */
  async function swap(
    change: () => void,
    target: () => HTMLElement | null | undefined,
  ) {
    root.value?.focus({ preventScroll: true });
    change();
    await nextTick();
    target()?.focus();
  }

  function open(value?: string) {
    void swap(
      () => {
        query.value = '';
        picking.value = { value };
        emit('search', '');
      },
      () =>
        panel.value?.querySelector<HTMLElement>('input:not(:disabled)') ??
        (panel.value ? getFocusable(panel.value)[0] : undefined),
    );
  }

  function cancel() {
    const at = replaced.value ? props.modelValue.indexOf(replaced.value) : -1;
    void swap(
      () => (picking.value = null),
      () => (at < 0 ? part('choose') : part('change', at)),
    );
  }

  function choose(item: T) {
    const items = [...props.modelValue];
    const at = replaced.value ? items.indexOf(replaced.value) : items.length;
    const added = at === items.length;
    items.splice(at, 1, item);
    void swap(
      () => {
        picking.value = null;
        status.value = props.chosenText(item.label);
        emit('update:modelValue', items);
      },
      // After one more, back to the button that adds, if there is still room.
      () => (added && part('choose')) || part('change', at),
    );
  }

  function remove(index: number) {
    const item = props.modelValue[index]!;
    void swap(
      () => {
        if (picking.value?.value === item.value) picking.value = null;
        status.value = props.removedText(item.label);
        emit(
          'update:modelValue',
          props.modelValue.filter((_, i) => i !== index),
        );
      },
      () =>
        part('remove', index) ??
        part('choose') ??
        part('remove', props.modelValue.length - 1),
    );
  }

  function onEscape(event: KeyboardEvent) {
    // Escape in an input method takes back what is being written.
    if (event.isComposing) return;
    // Closes the search only, not a modal around the field.
    event.preventDefault();
    event.stopPropagation();
    cancel();
  }

  // A press beside the search box leaves focus in it: what was found would
  // close, and the Cancel button move away under the pointer.
  function keepFocus(event: MouseEvent) {
    if (!(event.target as HTMLElement).closest('input')) event.preventDefault();
  }
</script>

<template>
  <div
    v-bind="attrs"
    :id="baseId"
    ref="root"
    role="group"
    tabindex="-1"
    :class="[base, `${inputBase}-field`]"
    :aria-labelledby="label ? labelId : attr('aria-labelledby')"
    :aria-describedby="describedBy(descId)"
    @focusin="onFocusin"
    @focusout="onFocusout"
  >
    <div v-if="label" :id="labelId" :class="`${inputBase}-label`">
      {{ label
      }}<template v-if="required">
        <RequiredMark />
        <span class="sr-only">, {{ requiredLabel }}</span>
      </template>
    </div>

    <p v-if="errorText" :id="descId" :class="`${inputBase}-error`" role="alert">
      {{ errorText }}
    </p>
    <p v-else-if="helpText" :id="descId" :class="`${inputBase}-help`">
      {{ helpText }}
    </p>

    <GTSortableList
      v-if="multiple && modelValue.length"
      :model-value="rows"
      item-key="value"
      :item-text="nameOf"
      :disabled="locked || modelValue.length < 2"
      hide-disabled
      :selected="isOpen ? picking?.value : undefined"
      :aria-label="listName()"
      :move-up-label="moveUpLabel"
      :move-down-label="moveDownLabel"
      :handle-label="handleLabel"
      :announce="announceMove"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <template #item="{ item, index }">
        <ItemPickerRow
          :item="item"
          :disabled="disabled"
          :readonly="readonly"
          :change-text="changeText"
          :change-label="changeLabel(item.label)"
          :remove-label="removeLabel(item.label)"
          @change="open(item.value)"
          @remove="remove(index)"
        >
          <template v-if="$slots.item" #default>
            <slot name="item" :item="item" :index="index" />
          </template>
        </ItemPickerRow>
      </template>
    </GTSortableList>
    <!-- A single one gives way to the search. -->
    <ItemPickerRow
      v-for="(item, index) in multiple || isOpen ? [] : modelValue"
      :key="item.value"
      :class="`${base}__single`"
      :item="item"
      :disabled="disabled"
      :readonly="readonly"
      :change-text="changeText"
      :change-label="changeLabel(item.label)"
      :remove-label="removeLabel(item.label)"
      @change="open(item.value)"
      @remove="remove(index)"
    >
      <template v-if="$slots.item" #default>
        <slot name="item" :item="item" :index="index" />
      </template>
    </ItemPickerRow>

    <div
      v-if="isOpen"
      ref="panel"
      :class="`${base}__panel`"
      @keydown.esc="onEscape"
    >
      <slot name="panel" :choose="choose" :cancel="cancel" :item="replaced">
        <!-- Capture: one Escape closes both the list and the search. -->
        <div @keydown.esc.capture="onEscape" @mousedown="keepFocus">
          <GTAutocomplete
            v-model="query"
            :suggestions="offered"
            :loading="loading"
            :min-chars="0"
            auto-highlight
            :placeholder="searchLabel"
            :aria-label="searchLabel"
            :no-results-text="noResultsText"
            :loading-text="loadingText"
            @search="emit('search', $event)"
            @select="choose($event as T)"
          >
            <template
              v-if="$slots.suggestion"
              #suggestion="{
                suggestion,
              }: {
                suggestion: AutocompleteSuggestion;
              }"
            >
              <slot name="suggestion" :suggestion="suggestion as T" />
            </template>
          </GTAutocomplete>
          <div :class="`${base}__foot`">
            <div :class="`${base}__found`" role="status">
              <slot name="note" :count="offered.length" />
            </div>
            <GTButton type="button" variant="link" size="sm" @click="cancel">
              {{ cancelText }}
            </GTButton>
          </div>
        </div>
      </slot>
    </div>
    <GTButton
      v-else-if="!readonly && hasRoom"
      :id="chooseId"
      type="button"
      variant="outlined"
      size="sm"
      data-part="choose"
      :class="`${base}__choose`"
      :disabled="disabled"
      :aria-labelledby="label ? `${labelId} ${chooseId}` : undefined"
      @click="open()"
    >
      {{ chooseText ?? (multiple ? 'Add' : 'Choose') }}
    </GTButton>
    <span
      v-else-if="readonly && !modelValue.length"
      :class="`${base}__empty`"
      >{{ emptyText }}</span
    >

    <template v-if="name">
      <input
        v-for="item in modelValue"
        :key="item.value"
        type="hidden"
        :name="name"
        :value="item.value"
        :disabled="disabled"
        :form="attr('form')"
      />
    </template>
    <span class="sr-only" role="status">{{ status }}</span>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-item-picker {
    // Holds the hidden texts.
    position: relative;

    // It only has focus while one of its buttons is replaced.
    &:focus {
      outline: none;
    }

    &__single {
      padding: tokens.space('sm') tokens.space('sm') tokens.space('sm')
        tokens.space('md');
      background: tokens.color('surface');
      border: tokens.border-width('thin') solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
    }

    &__single#{&}__row--error {
      border-color: tokens.color('error');
    }

    // In a narrow column the buttons go under the text, not beside half of it.
    &__chosen {
      display: flex;
      flex-wrap: wrap;
      gap: tokens.space('xs') tokens.space('sm');
      align-items: center;
    }

    &__text {
      display: flex;
      flex: 1 1 7rem;
      flex-direction: column;
      min-width: 0;
      font-size: tokens.font-size('sm');
      color: tokens.color('text');
      overflow-wrap: anywhere;
    }

    &__label {
      font-weight: tokens.font-weight('semibold');
    }

    // Text colour, as in GTAutocomplete: a marked row has a tinted ground.
    &__description {
      font-size: tokens.font-size('xs');
      color: tokens.color('text');
    }

    &__buttons {
      display: flex;
      flex-shrink: 0;
      gap: tokens.space('xs');
      align-items: center;
    }

    &__remove {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      padding: 0;
      font-size: tokens.font-size('lg');
      line-height: 1;
      color: tokens.color('text');
      background: transparent;
      border: 0;
      border-radius: tokens.radius('sm');
      cursor: pointer;

      &:hover:not(:disabled) {
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }

    &__note {
      margin: tokens.space('xs') 0 0;
      font-size: tokens.font-size('sm');
      color: tokens.color('text');

      &--error {
        color: tokens.color('error');
      }
    }

    &__panel {
      padding: tokens.space('sm');
      background: tokens.color('surface');
      border: tokens.border-width('thin') solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
    }

    // In the panel and not over the page: a list that floats is cut off in a
    // side column that scrolls.
    .#{$prefix}-autocomplete__dropdown {
      position: static;
      padding: 0;
      background: none;
      border: 0;
      border-radius: 0;
      box-shadow: none;
    }

    &__foot {
      display: flex;
      gap: tokens.space('sm');
      align-items: center;
      justify-content: space-between;
      margin-top: tokens.space('sm');
    }

    &__found {
      min-width: 0;
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
    }

    // GTButton has one text size for links.
    &__buttons,
    &__foot {
      .#{$prefix}-btn--link {
        font-size: tokens.font-size('sm');
      }
    }

    &__choose {
      align-self: flex-start;
    }

    &__empty {
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
    }
  }
</style>
