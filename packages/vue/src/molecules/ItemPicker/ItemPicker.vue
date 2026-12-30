<script setup lang="ts" generic="T extends ItemPickerItem">
  import { computed, nextTick, ref, useAttrs, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { getFocusable } from '@grundtone/utils';
  import { GTAutocomplete } from '../../atoms/Autocomplete';
  import type { AutocompleteSuggestion } from '../../atoms/Autocomplete/types';
  import { GTButton } from '../../atoms/Button';
  import { FieldMessage, fieldMessageId } from '../../atoms/Input/FieldMessage';
  import { RequiredMark } from '../../atoms/Input/RequiredMark';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import { useControlFocus } from '../../composables/useControlFocus';
  import { GTSortableList } from '../SortableList';
  import type { SortableAnnounceContext, SortableItem } from '../SortableList';
  import ItemPickerCompact from './ItemPickerCompact.vue';
  import ItemPickerRow from './ItemPickerRow.vue';
  import { useItemSearch } from './useItemSearch';
  import type {
    ItemPickerActionsSlotProps,
    ItemPickerItem,
    ItemPickerItemSlotProps,
    ItemPickerPanelSlotProps,
    ItemPickerProps,
  } from './types';

  const props = withDefaults(defineProps<ItemPickerProps<T>>(), {
    modelValue: () => [],
    suggestions: () => [],
    multiple: false,
    find: undefined,
    compact: false,
    markMatch: false,
    failed: false,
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
    failedText: 'The search failed',
    retryText: 'Try again',
    moreText: (shown: number, total: number) =>
      `The first ${shown} of ${total}. Write more to find others.`,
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
    /** In place of the Change button, the cross and the move buttons, such as a menu */
    actions?: (props: ItemPickerActionsSlotProps<T>) => unknown;
    /** What the cross shows, such as an icon */
    remove?: () => unknown;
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

  const search = useItemSearch(props);
  const { loading: searching, failed: searchFailed, more } = search;
  function find(text: string) {
    emit('search', text);
    search.search(text);
  }

  const autoId = `item-picker-${useId()}`;
  const baseId = computed(() => props.id ?? autoId);
  const labelId = computed(() => `${baseId.value}-label`);
  const chooseId = computed(() => `${baseId.value}-choose`);
  const descId = computed(() => fieldMessageId(props, baseId.value));

  const root = ref<HTMLElement | null>(null);
  const panel = ref<HTMLElement | null>(null);
  const status = ref('');
  const query = ref('');
  /** The search is open, for the item with this value or for one more. */
  const picking = ref<{ value?: string } | null>(null);

  const locked = computed(() => props.disabled || props.readonly);
  // Read-only, there is nothing to search for: the rows then say it all.
  const isCompact = computed(() => props.compact && !props.readonly);
  const isOpen = computed(
    () => !!picking.value && !locked.value && !isCompact.value,
  );
  const replaced = computed(() =>
    props.modelValue.find(item => item.value === picking.value?.value),
  );
  const hasRoom = computed(
    () =>
      props.modelValue.length < (props.multiple ? (props.max ?? Infinity) : 1),
  );
  const offered = computed(() => {
    const chosen = new Set(props.modelValue.map(item => item.value));
    return search.suggestions.value.filter(item => !chosen.has(item.value));
  });

  // GTSortableList takes any object; an interface has no index signature.
  const rows = computed(() => props.modelValue as (T & SortableItem)[]);
  const nameOf = (item: SortableItem) => String(item.label);
  const announceMove = ({ text, position, total }: SortableAnnounceContext) =>
    props.movedText(text, position, total);

  const part = (name: 'change' | 'remove' | 'choose', index = 0) =>
    root.value?.querySelectorAll<HTMLElement>(`[data-part="${name}"]`)[index];

  /** A button of a chosen item, or the first of what is there instead. */
  const button = (name: 'change' | 'remove', index: number) => {
    const row = root.value?.querySelectorAll<HTMLElement>(
      '[data-part="actions"]',
    )[index];
    return part(name, index) ?? (row && getFocusable(row)[0]);
  };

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
        find('');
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
      () => (at < 0 ? part('choose') : button('change', at)),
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
      () => (added && part('choose')) || button('change', at),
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
        button('remove', index) ??
        part('choose') ??
        button('remove', props.modelValue.length - 1),
    );
  }

  /** For `actions`; undefined where the item cannot go. */
  function mover(index: number, to: number) {
    const total = props.modelValue.length;
    if (!props.multiple || to < 0 || to >= total) return undefined;
    return () => {
      const items = [...props.modelValue];
      const [item] = items.splice(index, 1);
      items.splice(to, 0, item!);
      status.value = props.movedText(item!.label, to + 1, total);
      emit('update:modelValue', items);
    };
  }
  const actionsOf = (
    item: T,
    index: number,
  ): ItemPickerActionsSlotProps<T> => ({
    item,
    index,
    disabled: props.disabled,
    change: () => open(item.value),
    remove: () => remove(index),
    moveUp: mover(index, index - 1),
    moveDown: mover(index, index + 1),
  });

  // The search box takes the focus itself.
  function chooseCompact(item: T) {
    status.value = props.chosenText(item.label);
    emit(
      'update:modelValue',
      props.multiple ? [...props.modelValue, item] : [item],
    );
  }
  function removeCompact(index: number) {
    status.value = props.removedText(props.modelValue[index]!.label);
    emit(
      'update:modelValue',
      props.modelValue.filter((_, i) => i !== index),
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
    <component
      :is="isCompact ? 'label' : 'div'"
      v-if="label"
      :id="labelId"
      :for="isCompact ? `${baseId}-box` : undefined"
      :class="`${inputBase}-label`"
    >
      {{ label
      }}<template v-if="required">
        <RequiredMark />
        <span class="sr-only">, {{ requiredLabel }}</span>
      </template>
    </component>

    <FieldMessage
      :id="descId"
      :help-text="helpText"
      :error-text="errorText"
      :help-class="`${inputBase}-help`"
    />

    <ItemPickerCompact
      v-if="isCompact"
      :picker="props"
      :chosen="modelValue"
      :offered="offered"
      :loading="searching"
      :failed="searchFailed"
      :has-room="hasRoom"
      :input-id="`${baseId}-box`"
      :labelledby="label ? labelId : attr('aria-labelledby')"
      :label="attr('aria-label')"
      :describedby="describedBy(descId)"
      @search="find"
      @choose="chooseCompact"
      @remove="removeCompact"
    >
      <template v-if="$slots.suggestion" #suggestion="{ suggestion }">
        <slot name="suggestion" :suggestion="suggestion" />
      </template>
      <template v-if="$slots.remove" #remove><slot name="remove" /></template>
      <template v-if="$slots.note || more" #note>
        <slot name="note" :count="offered.length">{{ more }}</slot>
      </template>
    </ItemPickerCompact>

    <GTSortableList
      v-if="!isCompact && multiple && modelValue.length"
      :model-value="rows"
      item-key="value"
      :item-text="nameOf"
      :disabled="locked || modelValue.length < 2"
      hide-disabled
      :hide-moves="!!$slots.actions"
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
          <template v-if="$slots.actions" #actions>
            <slot name="actions" v-bind="actionsOf(item, index)" />
          </template>
          <template v-if="$slots.remove" #remove>
            <slot name="remove" />
          </template>
        </ItemPickerRow>
      </template>
    </GTSortableList>
    <!-- A single one gives way to the search. -->
    <ItemPickerRow
      v-for="(item, index) in multiple || isOpen || isCompact ? [] : modelValue"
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
      <template v-if="$slots.actions" #actions>
        <slot name="actions" v-bind="actionsOf(item, index)" />
      </template>
      <template v-if="$slots.remove" #remove>
        <slot name="remove" />
      </template>
    </ItemPickerRow>

    <!-- The search box says and does the rest. -->
    <template v-if="isCompact" />
    <div
      v-else-if="isOpen"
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
            :loading="searching"
            :failed="searchFailed"
            :failed-text="failedText"
            :retry-text="retryText"
            :mark="markMatch ? query : undefined"
            :min-chars="0"
            auto-highlight
            :placeholder="searchLabel"
            :aria-label="searchLabel"
            :no-results-text="noResultsText"
            :loading-text="loadingText"
            @search="find"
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
              <slot name="note" :count="offered.length">{{ more }}</slot>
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

    // As a field: the list lies over the page.
    &__compact .#{$prefix}-autocomplete__dropdown {
      position: absolute;
      padding: tokens.space('xs') 0;
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('lg');
      box-shadow: tokens.shadow('lg');
    }

    &__box--error .#{$prefix}-input,
    &__tag--error {
      border-color: tokens.color('error');
    }

    &__tags {
      display: flex;
      flex-wrap: wrap;
      gap: tokens.space('xs');
      margin: 0 0 tokens.space('xs');
      padding: 0;
      list-style: none;

      > li {
        min-width: 0;
        margin: 0;
      }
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
