<script setup lang="ts">
  import { computed, nextTick, onMounted, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { placeInWindow, useTopLayer } from '../../composables/topLayer';
  import { useOutsideClick } from '../../composables/useOutsideClick';
  import { visibleEdges } from '../../composables/visibleEdges';
  import MenuPanel from './MenuPanel.vue';
  import { menuSections } from './sections';
  import type {
    OverflowMenuItem,
    OverflowMenuProps,
    OverflowMenuTriggerSlotProps,
  } from './types';

  const props = withDefaults(defineProps<OverflowMenuProps>(), {
    // Explicit undefined: an absent boolean prop would otherwise be `false`,
    // and the menu could not tell "not controlled" from "closed".
    open: undefined,
    items: () => [],
    groups: undefined,
    label: undefined,
    disabled: false,
    triggerClass: undefined,
    align: 'right',
    ariaLabel: 'More options',
    dotLabel: 'new activity',
    triggerDot: false,
    triggerRole: undefined,
    triggerTabindex: undefined,
  });

  const emit = defineEmits<{
    select: [item: OverflowMenuItem];
    'update:open': [open: boolean];
  }>();

  defineSlots<{
    /** Replaces the default trigger content; the trigger stays the button */
    trigger?: (props: OverflowMenuTriggerSlotProps) => unknown;
    /** Non-interactive content under the items, outside the menu */
    footer?: () => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-overflow-menu`);

  const menuId = `overflow-${useId()}`;
  const triggerId = `${menuId}-trigger`;
  const localOpen = ref(false);
  const isOpen = computed(
    () => !props.disabled && (props.open ?? localOpen.value),
  );
  const triggerRef = ref<HTMLElement | null>(null);
  const menuRef = ref<InstanceType<typeof MenuPanel> | null>(null);
  const panelRef = computed<HTMLElement | null>(
    () => menuRef.value?.$el ?? null,
  );
  const panelPosition = ref<Record<string, string>>({});

  const sections = computed(() => menuSections(props));

  /** Only while closed: in the open menu the items show their own dots. */
  const showTriggerDot = computed(
    () =>
      props.triggerDot &&
      !isOpen.value &&
      sections.value.some(section => section.items.some(item => item.dot)),
  );

  const triggerAriaLabel = computed(() =>
    showTriggerDot.value
      ? `${props.ariaLabel}, ${props.dotLabel}`
      : props.ariaLabel,
  );

  function setOpen(open: boolean) {
    localOpen.value = open;
    emit('update:open', open);
  }

  function toggle() {
    if (isOpen.value) close();
    else open();
  }

  /** Between the trigger and the panel (0.125rem), in px. */
  const GAP = 2;

  /** In the top layer no box around the menu cuts the panel off. */
  const topLayer = useTopLayer({
    anchor: triggerRef,
    panel: panelRef,
    onMove: computePosition,
    onLost: () => {
      triggerRef.value?.focus({ preventScroll: true });
      close(false);
    },
  });

  function land() {
    topLayer.land();
    // The next panel is measured without the height of this one.
    panelPosition.value = {};
  }

  /** Where the panel goes in the window, once it is in the top layer. */
  function placeLifted(panel: HTMLElement, rect: DOMRect) {
    panelPosition.value = {
      ...placeInWindow(panel, rect, {
        align: props.align,
        gap: GAP,
        prefersAbove: rect.bottom > document.documentElement.clientHeight * 0.6,
      }),
      padding: '0',
    };
  }

  function computePosition() {
    if (!triggerRef.value) return;
    const rect = triggerRef.value.getBoundingClientRect();
    if (topLayer.isLifted() && panelRef.value)
      return placeLifted(panelRef.value, rect);
    const { left, right, top, bottom } = visibleEdges(triggerRef.value);
    const style: Record<string, string> = { display: 'block' };

    // Vertical: up in the bottom 40% of the window, or when there is no room
    // below. Never up past the top of a panel: what is there cannot be
    // scrolled to, and what is below can.
    const height = (panelRef.value?.offsetHeight ?? 0) + GAP;
    const fitsAbove = rect.top - top >= height;
    const fitsBelow = bottom - rect.bottom >= height;
    const low = rect.bottom > window.innerHeight * 0.6;
    if (low ? fitsAbove || top === 0 : fitsAbove && !fitsBelow) {
      style.bottom = '100%';
      style.top = 'auto';
      style.marginBottom = '0.125rem';
      style.marginTop = '0';
    } else {
      style.top = '100%';
      style.bottom = 'auto';
      style.marginTop = '0.125rem';
      style.marginBottom = '0';
    }

    // Horizontal: the side `align` asks for, unless the other has more room
    // and this one is too narrow for the panel.
    const room = { right: rect.right - left, left: right - rect.left };
    const width = panelRef.value?.offsetWidth ?? 0;

    // A box around the menu, such as a table that scrolls, has no room for it.
    const isBoxed =
      left > 0 ||
      top > 0 ||
      right < document.documentElement.clientWidth ||
      bottom < window.innerHeight;
    const fits =
      (fitsAbove || fitsBelow) && Math.max(room.left, room.right) >= width;
    if (isBoxed && !fits && panelRef.value && topLayer.lift())
      return placeLifted(panelRef.value, rect);

    const other = props.align === 'left' ? 'right' : 'left';
    const side =
      room[props.align] < width && room[other] > room[props.align]
        ? other
        : props.align;
    style[side] = '0';
    style[side === 'left' ? 'right' : 'left'] = 'auto';

    panelPosition.value = style;
  }

  /** Where the next opening puts focus. */
  let focusOnOpen: 'first' | 'last' = 'first';

  function open(focus: 'first' | 'last' = 'first') {
    focusOnOpen = focus;
    setOpen(true);
  }

  function close(restoreFocus = true) {
    setOpen(false);
    if (restoreFocus) triggerRef.value?.focus();
  }

  // Everything that follows from being open or closed hangs on the state, not
  // on the click, so it also runs when a parent changes `open`.
  function onOpened() {
    const focus = focusOnOpen;
    focusOnOpen = 'first';
    outsideClick.listen();
    nextTick(async () => {
      computePosition();
      // Focus before it is in its place would scroll the page to it.
      if (topLayer.isLifted()) await nextTick();
      menuRef.value?.focusItem(focus);
    });
  }

  function onClosed() {
    // Closed by `disabled`: it does not open again on its own.
    if (props.disabled) setOpen(false);
    land();
    outsideClick.stop();
    // Closed from outside while focus is on an item: the item is about to go
    // away, so hand focus back instead of dropping it on the body.
    if (panelRef.value?.contains(document.activeElement))
      triggerRef.value?.focus();
  }

  // Runs before the DOM update, so onClosed still sees the panel.
  watch(isOpen, now => (now ? onOpened() : onClosed()));
  onMounted(() => {
    if (isOpen.value) onOpened();
  });

  const outsideClick = useOutsideClick(
    () => [triggerRef.value, panelRef.value],
    close,
  );

  function onSelect(item: OverflowMenuItem) {
    emit('select', item);
    close();
  }

  function onKeydown(e: Event) {
    const ke = e as KeyboardEvent;
    if (!ke.key) return;
    if (!isOpen.value) {
      // APG menu button: Down opens on the first item, Up on the last.
      if (ke.key === 'ArrowDown' || ke.key === 'ArrowUp') {
        e.preventDefault();
        open(ke.key === 'ArrowUp' ? 'last' : 'first');
      }
      return;
    }
    if (ke.key !== 'Escape') return menuRef.value?.onKeydown(ke);
    // The open menu is the topmost layer: a modal or drawer around it
    // must not close on the same press.
    e.preventDefault();
    e.stopPropagation();
    close();
  }
</script>

<template>
  <div
    :class="[
      base,
      {
        [`${base}--open`]: isOpen,
        [`${base}--bordered`]: !!label,
      },
    ]"
    :role="triggerRole ? 'none' : undefined"
    @keydown="onKeydown"
  >
    <button
      :id="triggerId"
      ref="triggerRef"
      :class="triggerClass ?? `${base}__trigger`"
      :disabled="disabled"
      type="button"
      :role="triggerRole"
      :tabindex="triggerTabindex"
      :aria-expanded="isOpen"
      aria-haspopup="menu"
      :aria-controls="menuId"
      :aria-label="label || $slots.trigger ? undefined : triggerAriaLabel"
      @click.stop="toggle"
    >
      <slot name="trigger" :open="isOpen">
        <span v-if="label">{{ label }}</span>
        <span v-else aria-hidden="true">&#x22EF;</span>
      </slot>
      <template v-if="showTriggerDot">
        <span
          :class="[`${base}__dot`, `${base}__dot--trigger`]"
          aria-hidden="true"
        />
        <span class="sr-only">, {{ dotLabel }}</span>
      </template>
    </button>

    <MenuPanel
      v-if="isOpen"
      ref="menuRef"
      :menu-id="menuId"
      :labelledby="triggerId"
      :items="items"
      :groups="groups"
      :dot-label="dotLabel"
      :style="panelPosition"
      @select="onSelect"
    >
      <template v-if="$slots.footer" #footer>
        <slot name="footer" />
      </template>
    </MenuPanel>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-overflow-menu {
    position: relative;
    display: inline-block;

    &__trigger {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: tokens.space('xs');
      background: none;
      border: none;
      border-radius: tokens.radius('md');
      padding: tokens.space('xs') tokens.space('sm');
      cursor: pointer;
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('medium');
      line-height: 1;
      min-width: 2rem;
      min-height: 2rem;
      transition:
        color tokens.duration('fast') tokens.ease('ease'),
        background-color tokens.duration('fast') tokens.ease('ease');

      &:hover {
        color: tokens.color('text');
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }

    &--bordered &__trigger {
      border: 1px solid tokens.color('border-medium');
    }

    &__panel {
      position: absolute;
      top: 100%;
      margin-top: 0.125rem;
      min-width: 10rem;
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
      box-shadow: tokens.shadow('lg');
      z-index: tokens.z-index('dropdown');
      display: none;
      right: 0;
    }

    &--left .#{$prefix}-overflow-menu__panel {
      right: auto;
      left: 0;
    }

    &--open .#{$prefix}-overflow-menu__panel {
      display: block;
    }

    &__list {
      list-style: none !important;
      margin: 0;
      padding: 0.5rem 0;
      padding-left: 0;
    }

    &__item {
      margin: 0;
      padding: 0;
      list-style: none;

      &::before,
      &::marker {
        content: none;
      }
    }

    &__avatar {
      flex-shrink: 0;
    }

    &__text {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      min-width: 0;
    }

    &__label {
      white-space: nowrap;
    }

    // Text colour, not text-secondary: text-secondary on the surface panel is
    // under 4.5:1 in light mode. Size and weight carry the hierarchy.
    &__description {
      color: tokens.color('text');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('normal');
      white-space: nowrap;
    }

    &__dot {
      flex-shrink: 0;
      width: 0.5rem;
      height: 0.5rem;
      border-radius: tokens.radius('full');
      background: tokens.color('primary');

      // In the corner, so the trigger keeps its size when the dot comes and goes.
      &--trigger {
        position: absolute;
        top: 0.125rem;
        right: 0.125rem;
      }
    }

    &__check {
      flex-shrink: 0;
      width: 1rem;
      height: 1rem;
      color: tokens.color('primary');
    }

    // Check column, reserved on every item once one item is checkable.
    &__checkmark {
      flex-shrink: 0;
      width: 1em;
    }

    &__divider {
      height: 0;
      margin: 0.5rem 0;
      border: 0;
      border-top: 1px solid tokens.color('border-medium');
    }

    &__separator {
      height: 0;
      margin: 0;
      border-top: tokens.border-width('thin') solid
        tokens.color('border-medium');
    }

    // Text colour like the description: text-secondary on the panel surface is
    // under 4.5:1 in light mode. Size and weight carry the hierarchy.
    &__group-label {
      padding: tokens.space('sm') 1rem 0;
      color: tokens.color('text');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('semibold');
      line-height: tokens.line-height('normal');
    }

    &__icon {
      flex-shrink: 0;
    }

    &__hint {
      flex-shrink: 0;
      margin-left: auto;
      padding-left: tokens.space('md');
      color: tokens.color('text');
      font-size: tokens.font-size('xs');
      font-variant-numeric: tabular-nums;
    }

    // Not part of the menu: plain text a user can select and copy.
    &__footer {
      padding: tokens.space('sm') 1rem;
      border-top: tokens.border-width('thin') solid
        tokens.color('border-medium');
      color: tokens.color('text');
      font-size: tokens.font-size('xs');
      line-height: tokens.line-height('normal');
      user-select: text;
      cursor: auto;
    }

    &__link {
      display: flex;
      align-items: center;
      gap: tokens.space('sm');
      width: 100%;
      padding: 0.375rem 1rem;
      background: none;
      border: none;
      color: tokens.color('text');
      font-size: tokens.font-size('sm');
      text-decoration: none;
      cursor: pointer;
      text-align: left;
      white-space: nowrap;
      line-height: tokens.line-height('normal');
      border-radius: 0;
      transition: background-color tokens.duration('fast') tokens.ease('ease');

      &:hover {
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
        background: tokens.color('surface-alt');
      }

      &--active {
        font-weight: tokens.font-weight('semibold');
        color: tokens.color('primary');

        &::before {
          content: '\2713';
          display: inline-block;
          width: 1.25em;
          flex-shrink: 0;
        }
      }

      // error-dark, not error (4.30:1 on the panel in light mode, less on hover).
      &--danger {
        color: tokens.color('error-dark');

        &:hover {
          background: color-mix(in srgb, tokens.color('error') 8%, transparent);
        }
      }

      &--rich {
        padding: tokens.space('sm') 1rem;
        white-space: normal;
      }

      &--current {
        font-weight: tokens.font-weight('semibold');
      }

      &--disabled {
        color: tokens.color('text-secondary');
        opacity: 0.6;
        cursor: not-allowed;
        pointer-events: none;
      }
    }
  }
</style>
