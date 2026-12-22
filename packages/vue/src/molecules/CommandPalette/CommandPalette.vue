<script setup lang="ts">
  import { computed, nextTick, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import { GTKbd } from '../../atoms/Kbd';
  import GTModal from '../Modal/Modal.vue';
  import type {
    CommandPaletteGroup,
    CommandPaletteItem,
    CommandPaletteItemSlotProps,
    CommandPaletteProps,
  } from './types';

  const props = withDefaults(defineProps<CommandPaletteProps>(), {
    query: undefined,
    filter: true,
    loading: false,
    error: false,
    title: 'Kommandoer',
    inputLabel: 'Søg efter en kommando',
    placeholder: 'Skriv for at søge …',
    emptyText: 'Ingen resultater',
    loadingText: 'Henter …',
    errorText: 'Noget gik galt. Prøv igen.',
    moveHint: 'for at flytte',
    selectHint: 'for at vælge',
    closeHint: 'for at lukke',
    closeLabel: 'Luk',
    searchIcon: false,
    keyNames: () => ({}),
    closeOnSelect: true,
    clearOnClose: true,
    // Left unset so GTModal applies the dialog defaults.
    variant: undefined,
    transition: undefined,
    closePosition: undefined,
    closeIcon: undefined,
    titleAlign: undefined,
    size: 'md',
  });

  const emit = defineEmits<{
    'update:open': [value: boolean];
    'update:query': [value: string];
    select: [item: CommandPaletteItem];
  }>();

  defineSlots<{
    /** Trailing content per option, e.g. a status indicator or a shortcut */
    'item-trailing'?: (props: CommandPaletteItemSlotProps) => unknown;
    /** Replaces the default key hints */
    footer?: () => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-command-palette`);

  const uid = `command-palette-${useId()}`;
  const inputId = `${uid}-input`;
  const listboxId = `${uid}-listbox`;
  const groupId = (g: number) => `${uid}-group-${g}`;
  const optionId = (i: number) => `${uid}-option-${i}`;

  // The query works bound (v-model:query) and unbound.
  const localQuery = ref(props.query ?? '');
  watch(
    () => props.query,
    q => {
      if (q !== undefined) localQuery.value = q;
    },
  );

  function setQuery(value: string) {
    localQuery.value = value;
    emit('update:query', value);
  }

  function matches(item: CommandPaletteItem, needle: string) {
    return `${item.title} ${item.detail ?? ''}`
      .toLocaleLowerCase()
      .includes(needle);
  }

  /** Groups to render, filtered unless the caller filters. */
  const visibleGroups = computed<CommandPaletteGroup[]>(() => {
    const needle = localQuery.value.trim().toLocaleLowerCase();
    if (!props.filter || !needle) {
      return props.groups.filter(g => g.items.length > 0);
    }
    return props.groups
      .map(g => ({ ...g, items: g.items.filter(i => matches(i, needle)) }))
      .filter(g => g.items.length > 0);
  });

  /** Every rendered option with its index across groups (for the ids). */
  const flat = computed(() => {
    let index = 0;
    return visibleGroups.value.map(g =>
      g.items.map(item => ({ item, index: index++ })),
    );
  });

  const enabled = computed(() =>
    flat.value.flat().filter(o => !o.item.disabled),
  );

  const activeIndex = ref(-1);
  const activeId = computed(() =>
    activeIndex.value >= 0 ? optionId(activeIndex.value) : undefined,
  );

  function first() {
    activeIndex.value = enabled.value[0]?.index ?? -1;
  }

  // A new query starts on the first match; new results keep the active
  // option when it is still there.
  watch(localQuery, first);
  watch(enabled, list => {
    if (!list.some(o => o.index === activeIndex.value)) first();
  });

  function move(step: 1 | -1) {
    const list = enabled.value;
    if (!list.length) return;
    const at = list.findIndex(o => o.index === activeIndex.value);
    const next =
      at === -1
        ? step === 1
          ? 0
          : list.length - 1
        : (at + step + list.length) % list.length;
    activeIndex.value = list[next]!.index;
  }

  watch(activeIndex, index => {
    if (index < 0) return;
    nextTick(() => {
      const el = document.getElementById(optionId(index));
      el?.scrollIntoView?.({ block: 'nearest' });
    });
  });

  function setOpen(value: boolean) {
    emit('update:open', value);
  }

  function choose(item: CommandPaletteItem) {
    if (item.disabled) return;
    emit('select', item);
    if (props.closeOnSelect) setOpen(false);
  }

  function onKeydown(e: KeyboardEvent) {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        move(1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        move(-1);
        break;
      case 'Home':
        if (!enabled.value.length) return;
        e.preventDefault();
        activeIndex.value = enabled.value[0]!.index;
        break;
      case 'End':
        if (!enabled.value.length) return;
        e.preventDefault();
        activeIndex.value = enabled.value[enabled.value.length - 1]!.index;
        break;
      case 'Enter': {
        if (e.isComposing) return;
        const active = enabled.value.find(o => o.index === activeIndex.value);
        if (!active) return;
        e.preventDefault();
        choose(active.item);
        break;
      }
      // Escape bubbles to GTModal, which closes the palette.
    }
  }

  function onHover(index: number, item: CommandPaletteItem) {
    if (!item.disabled) activeIndex.value = index;
  }

  watch(
    () => props.open,
    isOpen => {
      if (isOpen) first();
      else if (props.clearOnClose && localQuery.value) setQuery('');
    },
    { immediate: true },
  );

  const status = computed(() => {
    if (props.loading) return props.loadingText;
    if (props.error) return props.errorText;
    return flat.value.flat().length ? '' : props.emptyText;
  });
</script>

<template>
  <GTModal
    :open="open"
    :title="title"
    :variant="variant"
    :transition="transition"
    :close-position="closePosition"
    :close-icon="closeIcon"
    :title-align="titleAlign"
    :size="size"
    :close-label="closeLabel"
    :initial-focus="`#${inputId}`"
    @update:open="setOpen"
  >
    <div :class="base">
      <div
        :class="[`${base}__field`, { [`${base}__field--icon`]: searchIcon }]"
      >
        <GTIcon
          v-if="searchIcon"
          name="search"
          size="sm"
          :class="`${base}__search-icon`"
        />
        <input
          :id="inputId"
          :class="`${base}__input`"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          :aria-expanded="flat.length > 0"
          :aria-controls="listboxId"
          :aria-activedescendant="activeId"
          :aria-label="inputLabel"
          :placeholder="placeholder"
          :value="localQuery"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          @input="setQuery(($event.target as HTMLInputElement).value)"
          @keydown="onKeydown"
        />
      </div>

      <div
        :id="listboxId"
        role="listbox"
        :aria-label="title"
        :class="`${base}__listbox`"
      >
        <div
          v-for="(group, g) in visibleGroups"
          :key="group.label"
          role="group"
          :aria-labelledby="groupId(g)"
          :class="`${base}__group`"
        >
          <div
            :id="groupId(g)"
            role="presentation"
            :class="`${base}__group-label`"
          >
            {{ group.label }}
          </div>
          <div
            v-for="option in flat[g]"
            :id="optionId(option.index)"
            :key="option.item.id"
            role="option"
            :aria-selected="option.index === activeIndex ? 'true' : 'false'"
            :aria-disabled="option.item.disabled || undefined"
            :class="[
              `${base}__option`,
              {
                [`${base}__option--active`]: option.index === activeIndex,
                [`${base}__option--disabled`]: option.item.disabled,
              },
            ]"
            @mousedown.prevent
            @mousemove="onHover(option.index, option.item)"
            @click="choose(option.item)"
          >
            <GTIcon
              v-if="option.item.icon"
              :name="option.item.icon"
              size="sm"
              :class="`${base}__icon`"
            />
            <span :class="`${base}__text`">
              <span :class="`${base}__title`">{{ option.item.title }}</span>
              <span v-if="option.item.detail" :class="`${base}__detail`">{{
                option.item.detail
              }}</span>
            </span>
            <span v-if="$slots['item-trailing']" :class="`${base}__trailing`">
              <slot
                name="item-trailing"
                :item="option.item"
                :active="option.index === activeIndex"
              />
            </span>
          </div>
        </div>
      </div>

      <!-- Always in the tree, so a change is announced. -->
      <div
        role="status"
        :class="[`${base}__status`, { [`${base}__status--error`]: error }]"
      >
        {{ status }}
      </div>

      <div :class="`${base}__footer`">
        <slot name="footer">
          <span :class="`${base}__hint`">
            <GTKbd :keys="['up', 'down']" :key-names="keyNames" size="sm" />
            {{ moveHint }}
          </span>
          <span :class="`${base}__hint`">
            <GTKbd keys="enter" :key-names="keyNames" size="sm" />
            {{ selectHint }}
          </span>
          <span :class="`${base}__hint`">
            <GTKbd keys="esc" :key-names="keyNames" size="sm" />
            {{ closeHint }}
          </span>
        </slot>
      </div>
    </div>
  </GTModal>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-command-palette {
    display: flex;
    flex-direction: column;
    gap: tokens.space('sm');
    min-height: 0;

    &__field {
      position: relative;
    }

    &__search-icon {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: tokens.space('md');
      transform: translateY(-50%);
      color: tokens.color('text-secondary');
      pointer-events: none;
    }

    &__field--icon &__input {
      padding-inline-start: calc(tokens.space('md') + 1.5rem);
    }

    &__input {
      width: 100%;
      padding: tokens.space('sm') tokens.space('md');
      font: inherit;
      font-size: tokens.font-size('base');
      color: tokens.color('text');
      background: tokens.color('surface');
      border: tokens.border-width('thin') solid tokens.color('border-medium');
      border-radius: tokens.radius('md');

      &::placeholder {
        color: tokens.color('text-secondary');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }

    &__listbox {
      max-height: 22rem;
      overflow-y: auto;
    }

    &__group + &__group {
      margin-top: tokens.space('sm');
    }

    // Text colour, not text-secondary: size and weight carry the hierarchy
    // and the contrast stays at 4.5:1 on every surface.
    &__group-label {
      padding: tokens.space('xs') tokens.space('sm');
      color: tokens.color('text');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('semibold');
    }

    &__option {
      display: flex;
      align-items: center;
      gap: tokens.space('sm');
      padding: tokens.space('sm');
      border-radius: tokens.radius('md');
      color: tokens.color('text');
      cursor: pointer;

      // Active: tint plus an inset bar, not colour alone.
      &--active {
        background: tokens.color('surface-alt');
        box-shadow: inset tokens.border-width('thick') 0 0
          tokens.color('primary');
      }

      &--disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
    }

    &__icon {
      flex-shrink: 0;
    }

    &__text {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      min-width: 0;
    }

    &__title {
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('medium');
    }

    &__detail {
      font-size: tokens.font-size('xs');
      overflow-wrap: anywhere;
    }

    &__trailing {
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      gap: tokens.space('xs');
    }

    &__status {
      font-size: tokens.font-size('sm');
      color: tokens.color('text');

      &--error {
        color: tokens.color('error');
      }
    }

    &__footer {
      display: flex;
      flex-wrap: wrap;
      gap: tokens.space('md');
      padding-top: tokens.space('sm');
      border-top: tokens.border-width('thin') solid tokens.color('border-light');
      font-size: tokens.font-size('xs');
      color: tokens.color('text');
    }

    &__hint {
      display: inline-flex;
      align-items: center;
      gap: tokens.space('xs');
    }
  }
</style>
