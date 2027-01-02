<script setup lang="ts">
  import { computed, nextTick, onBeforeUnmount, ref, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { placeInWindow, showInTopLayer } from '../../composables/topLayer';
  import { useOutsideClick } from '../../composables/useOutsideClick';
  import MenuPanel from '../OverflowMenu/MenuPanel.vue';
  import type { OverflowMenuItem } from '../OverflowMenu/types';
  import type { ContextMenuProps } from './types';
  import { useLongPress } from './useLongPress';

  const props = withDefaults(defineProps<ContextMenuProps>(), {
    items: () => [],
    groups: undefined,
    ariaLabel: 'Actions',
    disabled: false,
    dotLabel: 'new activity',
  });

  const emit = defineEmits<{
    /** About to open. `target` is what was pressed: set `items` for it here */
    open: [target: HTMLElement];
    close: [];
    select: [item: OverflowMenuItem];
  }>();

  defineSlots<{
    /** What the menu is about */
    default?: () => unknown;
  }>();

  const base = computed(() => `${getClassPrefix()}-context-menu`);
  const menuId = `context-${useId()}`;
  const isOpen = ref(false);
  /** Each opening has a panel of its own: one that is shown cannot be again. */
  const opening = ref(0);
  const menuRef = ref<InstanceType<typeof MenuPanel> | null>(null);
  const panel = () => (menuRef.value?.$el as HTMLElement | undefined) ?? null;

  /** Measured in the window before it has a place. */
  const UNPLACED = { display: 'block', position: 'fixed', padding: '0' };
  const panelStyle = ref<Record<string, string>>(UNPLACED);
  /** To the edge of the window, in px. */
  const EDGE = 4;

  /** Where focus was, and goes back to. */
  let previousFocus: HTMLElement | null = null;
  let listeners: AbortController | undefined;

  /** Here the browser's own menu is the useful one: paste, spelling. */
  const TEXT_FIELD =
    'input, textarea, [contenteditable]:not([contenteditable="false"])';

  const isTaken = (target: HTMLElement) =>
    props.disabled || !!target.closest(TEXT_FIELD);

  function stopListening() {
    listeners?.abort();
    listeners = undefined;
    outsideClick.stop();
  }

  function close(restoreFocus = true) {
    if (!isOpen.value) return;
    isOpen.value = false;
    stopListening();
    if (restoreFocus) previousFocus?.focus({ preventScroll: true });
    previousFocus = null;
    emit('close');
  }

  const outsideClick = useOutsideClick(() => [panel()], close);

  /** What makes the place of the menu wrong, or begins something else. */
  function closeOn(event: Event) {
    if (!panel()?.contains(event.target as Node)) close();
  }

  function listen() {
    stopListening();
    outsideClick.listen();
    listeners = new AbortController();
    const options = { capture: true, signal: listeners.signal };
    document.addEventListener('scroll', closeOn, options);
    document.addEventListener('contextmenu', closeOn, options);
    window.addEventListener('resize', () => close(), options);
  }

  async function openAt(target: HTMLElement, x: number, y: number) {
    // Open already, e.g. by the long press that this event is about too.
    if (!isOpen.value)
      previousFocus = document.activeElement as HTMLElement | null;
    emit('open', target);
    panelStyle.value = UNPLACED;
    opening.value++;
    isOpen.value = true;
    await nextTick();
    const el = panel();
    if (!el) return;
    showInTopLayer(el);
    const hasRoom =
      x + el.offsetWidth + EDGE <= document.documentElement.clientWidth;
    panelStyle.value = {
      ...placeInWindow(
        el,
        { left: x, right: x, top: y, bottom: y },
        { align: hasRoom ? 'left' : 'right', gap: 0, edge: EDGE },
      ),
      padding: '0',
    };
    await nextTick();
    if (panel() !== el) return;
    menuRef.value?.focusItem('first');
    listen();
  }

  /** From the keyboard: at the thing that has focus. */
  function openOn(target: HTMLElement) {
    const { left, bottom } = target.getBoundingClientRect();
    void openAt(target, left, bottom);
  }

  function onContextmenu(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (panel()?.contains(target)) return event.preventDefault();
    // Taken by a menu inside this one.
    if (event.defaultPrevented || isTaken(target)) return;
    event.preventDefault();
    press.cancel();
    if (event.clientX || event.clientY)
      void openAt(target, event.clientX, event.clientY);
    else openOn(target);
  }

  const press = useLongPress(event =>
    openAt(event.target as HTMLElement, event.clientX, event.clientY),
  );

  function onPointerdown(event: PointerEvent) {
    const target = event.target as HTMLElement;
    if (!panel()?.contains(target) && !isTaken(target))
      press.onPointerdown(event);
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target as HTMLElement;
    if (!isOpen.value) {
      const isMenuKey =
        event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey);
      if (!isMenuKey || event.defaultPrevented || isTaken(target)) return;
      event.preventDefault();
      return openOn(target);
    }
    // Focus is back where it was before Tab moves on from there.
    if (event.key === 'Tab') return close();
    if (event.key !== 'Escape') return menuRef.value?.onKeydown(event);
    // A modal or drawer around it must not close on the same press.
    event.preventDefault();
    event.stopPropagation();
    close();
  }

  function onSelect(item: OverflowMenuItem) {
    emit('select', item);
    close();
  }

  onBeforeUnmount(stopListening);
</script>

<template>
  <div
    :class="base"
    @contextmenu="onContextmenu"
    @keydown="onKeydown"
    @pointerdown="onPointerdown"
    @pointermove="press.onPointermove"
    @pointerup="press.cancel"
    @pointercancel="press.cancel"
  >
    <slot />
    <MenuPanel
      v-if="isOpen"
      :key="opening"
      ref="menuRef"
      :menu-id="menuId"
      :label="ariaLabel"
      :items="items"
      :groups="groups"
      :dot-label="dotLabel"
      :style="panelStyle"
      @select="onSelect"
    />
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-context-menu {
    // A long press opens this menu, not the preview of a link.
    -webkit-touch-callout: none;
  }
</style>
