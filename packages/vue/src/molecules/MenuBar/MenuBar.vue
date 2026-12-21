<script setup lang="ts">
  import { computed, ref, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTOverflowMenu, type OverflowMenuItem } from '../OverflowMenu';
  import { typeaheadIndex } from '../OverflowMenu/typeahead';
  import type {
    MenuBarEntry,
    MenuBarItem,
    MenuBarLabelSlotProps,
    MenuBarMenu,
    MenuBarProps,
  } from './types';

  const props = withDefaults(defineProps<MenuBarProps>(), {
    ariaLabel: 'Menulinje',
  });

  const emit = defineEmits<{
    select: [item: MenuBarItem, menu: MenuBarMenu];
  }>();

  defineSlots<{
    /** Before the menus, outside the menubar role, e.g. a logo */
    start?: () => unknown;
    /** Replaces the text of a top-level item; the item stays the trigger */
    label?: (props: MenuBarLabelSlotProps) => unknown;
    /** After the menus, outside the menubar role, e.g. a status lamp */
    end?: () => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-menu-bar`);

  /** A GTOverflowMenu item that remembers the entry it was made from. */
  type SourcedItem = OverflowMenuItem & { source: MenuBarItem };

  function toMenuItem(source: MenuBarItem): SourcedItem {
    const { label, value, href, target, rel, disabled, danger, checked, icon } =
      source;
    return {
      ...{ label, value, href, target, rel, disabled, danger, checked, icon },
      hint: source.shortcut,
      hintLabel: source.shortcutLabel,
      source,
    };
  }

  /** Separators split the entries into groups; empty groups are dropped. */
  function toGroups(entries: MenuBarEntry[]) {
    const groups: { items: SourcedItem[] }[] = [{ items: [] }];
    for (const entry of entries) {
      if (entry.separator) groups.push({ items: [] });
      else groups[groups.length - 1]!.items.push(toMenuItem(entry));
    }
    return groups.filter(group => group.items.length > 0);
  }

  const entries = computed(() =>
    props.menus.map(menu => ({ menu, groups: toGroups(menu.items) })),
  );

  // One index, so two menus cannot be open at the same time.
  const openIndex = ref<number | null>(null);
  /** Roving tabindex: the top-level item that is the bar's tab stop. */
  const activeIndex = ref(0);
  const menubarRef = ref<HTMLElement | null>(null);

  watch(
    () => props.menus.length,
    count => {
      if (activeIndex.value >= count) activeIndex.value = 0;
      if (openIndex.value !== null && openIndex.value >= count)
        openIndex.value = null;
    },
  );

  function triggers() {
    return Array.from(
      menubarRef.value?.querySelectorAll<HTMLElement>('[aria-haspopup]') ?? [],
    );
  }

  /** The menu that opened by pointing at it and has not been clicked since. */
  let pointedOpen: number | null = null;

  function onMenuOpen(i: number, open: boolean) {
    pointedOpen = null;
    if (open) openIndex.value = i;
    else if (openIndex.value === i) openIndex.value = null;
  }

  // Not for touch, where the tap itself opens the menu right after.
  function onPointerenter(e: PointerEvent, i: number) {
    const { value: open } = openIndex;
    if (open === null || open === i || e.pointerType === 'touch') return;
    openIndex.value = i;
    pointedOpen = i;
  }

  // Someone who clicks a top-level item while another menu is open has already
  // opened it by pointing at it. That click must not toggle it shut again.
  function onClickCapture(e: MouseEvent, i: number) {
    if (pointedOpen !== i) return;
    if (!triggers()[i]?.contains(e.target as Node)) return;
    pointedOpen = null;
    e.stopPropagation();
  }

  function onSelect(item: OverflowMenuItem, menu: MenuBarMenu) {
    const { source } = item as SourcedItem;
    source.onSelect?.();
    emit('select', source, menu);
  }

  /** Move along the bar: an open menu follows, a closed bar moves focus only. */
  function moveTo(i: number) {
    pointedOpen = null;
    if (openIndex.value === null) triggers()[i]?.focus();
    else openIndex.value = i;
  }

  // Up, Down, Enter, Space, Escape and everything inside an open menu is
  // GTOverflowMenu's; the bar adds what goes across the menus.
  function onKeydown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const count = props.menus.length;
    const isOpen = openIndex.value !== null;
    const current = openIndex.value ?? activeIndex.value;
    let next: number;

    if (e.key === 'Tab') {
      // Leave from the top-level item, so Tab lands after the bar.
      if (isOpen) {
        triggers()[current]?.focus();
        openIndex.value = null;
      }
      return;
    }
    if (e.key === 'ArrowRight') next = (current + 1) % count;
    else if (e.key === 'ArrowLeft') next = (current - 1 + count) % count;
    else if (isOpen) return;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;
    else {
      const labels = props.menus.map(menu => menu.label);
      next = typeaheadIndex(labels, current, e.key);
    }
    if (next < 0) return;
    e.preventDefault();
    moveTo(next);
  }
</script>

<template>
  <div :class="base">
    <div v-if="$slots.start" :class="`${base}__start`">
      <slot name="start" />
    </div>
    <div
      ref="menubarRef"
      :class="`${base}__menus`"
      role="menubar"
      :aria-label="ariaLabel"
      @keydown="onKeydown"
    >
      <GTOverflowMenu
        v-for="({ menu, groups }, i) in entries"
        :key="i"
        :class="`${base}__menu`"
        :groups="groups"
        :open="openIndex === i"
        align="left"
        trigger-role="menuitem"
        :trigger-tabindex="activeIndex === i ? 0 : -1"
        @update:open="onMenuOpen(i, $event)"
        @select="onSelect($event, menu)"
        @focusin="activeIndex = i"
        @pointerenter="onPointerenter($event, i)"
        @click.capture="onClickCapture($event, i)"
      >
        <template #trigger="{ open }">
          <slot name="label" :menu="menu" :open="open">{{ menu.label }}</slot>
        </template>
      </GTOverflowMenu>
    </div>
    <div v-if="$slots.end" :class="`${base}__end`">
      <slot name="end" />
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  // Placement (sticky, fixed) is the consumer's: put a class on the component.
  // The menus are GTOverflowMenu panels on --z-dropdown.
  .#{$prefix}-menu-bar {
    display: flex;
    align-items: center;
    gap: tokens.space('sm');
    padding: 0 tokens.space('sm');
    color: tokens.color('text');
    background: tokens.color('surface');
    border-bottom: tokens.border-width('thin') solid
      tokens.color('border-medium');

    // Wraps rather than scrolls: a scroll container would clip the panels.
    &__menus {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
    }

    &__start,
    &__end {
      display: flex;
      align-items: center;
      gap: tokens.space('sm');
    }

    &__end {
      margin-left: auto;
    }

    .#{$prefix}-overflow-menu__trigger {
      color: tokens.color('text');
      font-weight: tokens.font-weight('normal');
      border-radius: tokens.radius('sm');

      // Neighbours touch, so the ring goes inside.
      &:focus-visible {
        outline-offset: -2px;
      }
    }

    .#{$prefix}-overflow-menu--open .#{$prefix}-overflow-menu__trigger {
      background: tokens.color('surface-alt');
    }
  }
</style>
