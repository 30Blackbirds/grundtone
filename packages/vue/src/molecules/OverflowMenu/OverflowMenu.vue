<script setup lang="ts">
  import {
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    useId,
    watch,
  } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTAvatar } from '../../atoms/Avatar';
  import { GTIcon } from '../../atoms/Icon';
  import { visibleEdges } from '../../composables/visibleEdges';
  import { typeaheadIndex } from './typeahead';
  import type {
    OverflowMenuGroup,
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
  const panelRef = ref<HTMLElement | null>(null);
  const panelPosition = ref<Record<string, string>>({});

  /** Items with a sub-line, avatar, dot or current mark use the richer layout. */
  function isRich(item: OverflowMenuItem) {
    return !!(item.description || item.avatar || item.dot || item.current);
  }

  // `groups` wins when it has entries; otherwise `items` is one unlabelled
  // section, which renders exactly as before.
  const grouped = computed(() => !!props.groups?.length);
  const sections = computed<OverflowMenuGroup[]>(() =>
    grouped.value ? props.groups! : [{ items: props.items }],
  );

  const enabledItems = computed(() =>
    sections.value.flatMap(section => section.items.filter(i => !i.disabled)),
  );

  /** One checkable item gives the whole menu a check column, so labels align. */
  const hasChecks = computed(() =>
    sections.value.some(section => section.items.some(isCheckable)),
  );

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

  function isCheckable(item: OverflowMenuItem) {
    return item.checked !== undefined && !item.href;
  }

  const descId = (g: number, i: number) => `${menuId}-desc-${g}-${i}`;
  const hintId = (g: number, i: number) => `${menuId}-hint-${g}-${i}`;
  const groupLabelId = (g: number) => `${menuId}-group-${g}`;

  /** Description and hint are read after the name, not as part of it. */
  function describedBy(item: OverflowMenuItem, g: number, i: number) {
    const ids = [
      item.description ? descId(g, i) : '',
      item.hint || item.hintLabel ? hintId(g, i) : '',
    ].filter(Boolean);
    return ids.length ? ids.join(' ') : undefined;
  }

  function relFor(item: OverflowMenuItem) {
    if (item.rel) return item.rel;
    return item.target === '_blank' ? 'noopener noreferrer' : undefined;
  }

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

  /** The panel is in the top layer, where no box around the menu cuts it off. */
  let lifted = false;

  function lift(panel: HTMLElement) {
    lifted = true;
    panel.setAttribute('popover', 'manual');
    panel.showPopover();
    // It no longer moves with the trigger.
    document.addEventListener('scroll', follow, { capture: true });
    window.addEventListener('resize', follow);
  }

  function land() {
    lifted = false;
    document.removeEventListener('scroll', follow, { capture: true });
    window.removeEventListener('resize', follow);
    // The next panel is measured without the height of this one.
    panelPosition.value = {};
  }

  function follow(event: Event) {
    if (panelRef.value?.contains(event.target as Node)) return;
    const trigger = triggerRef.value;
    if (!trigger) return;
    // Scrolled out of its box: a menu there would point at nothing.
    const { left, right, top, bottom } = visibleEdges(trigger);
    const rect = trigger.getBoundingClientRect();
    const isSeen =
      rect.bottom > top &&
      rect.top < bottom &&
      rect.right > left &&
      rect.left < right;
    if (isSeen) return computePosition();
    trigger.focus({ preventScroll: true });
    close(false);
  }

  /** Where the panel goes in the window, once it is in the top layer. */
  function placeInWindow(panel: HTMLElement, rect: DOMRect) {
    const { clientWidth, clientHeight } = document.documentElement;
    const height = panel.scrollHeight + panel.offsetHeight - panel.clientHeight;
    const above = rect.top - GAP;
    const below = clientHeight - rect.bottom - GAP;
    const low = rect.bottom > clientHeight * 0.6;
    const goesUp = low
      ? above >= height || above > below
      : below < height && above > below;
    const room = Math.max(0, goesUp ? above : below);
    const x =
      props.align === 'left' ? rect.left : rect.right - panel.offsetWidth;
    panelPosition.value = {
      display: 'block',
      position: 'fixed',
      inset: 'auto',
      [goesUp ? 'bottom' : 'top']: `${
        goesUp ? clientHeight - above : rect.bottom + GAP
      }px`,
      left: `${Math.max(0, Math.min(x, clientWidth - panel.offsetWidth))}px`,
      maxHeight: `${room}px`,
      margin: '0',
      padding: '0',
      overflow: 'auto',
    };
  }

  function computePosition() {
    if (!triggerRef.value) return;
    const rect = triggerRef.value.getBoundingClientRect();
    if (lifted && panelRef.value) return placeInWindow(panelRef.value, rect);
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
    if (isBoxed && !fits && panelRef.value && 'showPopover' in panelRef.value) {
      lift(panelRef.value);
      return placeInWindow(panelRef.value, rect);
    }

    const other = props.align === 'left' ? 'right' : 'left';
    const side =
      room[props.align] < width && room[other] > room[props.align]
        ? other
        : props.align;
    style[side] = '0';
    style[side === 'left' ? 'right' : 'left'] = 'auto';

    panelPosition.value = style;
  }

  // `[role^=]`: plain items and checkable ones (menuitemcheckbox).
  const enabledSelector = '[role^="menuitem"]:not([aria-disabled="true"])';

  function itemElements() {
    return Array.from(
      panelRef.value?.querySelectorAll<HTMLElement>(enabledSelector) ?? [],
    );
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
    // Capture: a click handler that sets `open` has already passed the capture
    // phase, so the opening click itself is not taken for an outside click.
    document.addEventListener('click', onOutsideClick, true);
    nextTick(async () => {
      computePosition();
      // Focus before it is in its place would scroll the page to it.
      if (lifted) await nextTick();
      const items = itemElements();
      // Start on the current choice when there is one (e.g. a switcher).
      const target =
        focus === 'last'
          ? items[items.length - 1]
          : (items.find(el => el.getAttribute('aria-current') === 'true') ??
            items[0]);
      target?.focus();
    });
  }

  function onClosed() {
    // Closed by `disabled`: it does not open again on its own.
    if (props.disabled) setOpen(false);
    land();
    document.removeEventListener('click', onOutsideClick, true);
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

  function onOutsideClick(e: Event) {
    const target = e.target as Node;
    if (triggerRef.value?.contains(target) || panelRef.value?.contains(target))
      return;
    // Focus goes back to the trigger unless the click moved it elsewhere, e.g.
    // into a text field.
    const active = document.activeElement;
    close(
      !active || active === document.body || !!panelRef.value?.contains(active),
    );
  }

  // Links navigate: only items without href (buttons) and disabled items have
  // their default prevented.
  function onItemClick(e: Event, item: OverflowMenuItem) {
    if (item.disabled) {
      e.preventDefault();
      return;
    }
    if (!item.href) e.preventDefault();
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
    const items = itemElements();
    const idx = items.indexOf(document.activeElement as HTMLElement);

    switch (ke.key) {
      case 'Escape':
        // The open menu is the topmost layer: a modal or drawer around it
        // must not close on the same press.
        e.preventDefault();
        e.stopPropagation();
        close();
        break;
      case ' ': {
        // Space activates a menu item; links do not do that natively.
        const el = document.activeElement as HTMLElement | null;
        if (el?.tagName === 'A' && items.includes(el)) {
          e.preventDefault();
          el.click();
        }
        break;
      }
      case 'ArrowDown':
        e.preventDefault();
        items[(idx + 1) % items.length]?.focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length]?.focus();
        break;
      case 'Home':
        e.preventDefault();
        items[0]?.focus();
        break;
      case 'End':
        e.preventDefault();
        items[items.length - 1]?.focus();
        break;
      default: {
        if (idx < 0 || ke.ctrlKey || ke.metaKey || ke.altKey) return;
        const labels = enabledItems.value.map(item => item.label);
        items[typeaheadIndex(labels, idx, ke.key)]?.focus();
      }
    }
  }

  onBeforeUnmount(() => {
    land();
    document.removeEventListener('click', onOutsideClick, true);
  });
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

    <!-- With a footer the panel holds the menu and the footer side by side in
         the tree, so the footer is not inside role="menu". -->
    <div
      v-if="isOpen"
      :id="$slots.footer ? undefined : menuId"
      ref="panelRef"
      :class="`${base}__panel`"
      :role="$slots.footer ? undefined : 'menu'"
      :aria-labelledby="$slots.footer ? undefined : triggerId"
      :style="panelPosition"
    >
      <div
        :id="$slots.footer ? menuId : undefined"
        :class="`${base}__menu`"
        :role="$slots.footer ? 'menu' : 'none'"
        :aria-labelledby="$slots.footer ? triggerId : undefined"
      >
        <template v-for="(section, g) in sections" :key="g">
          <div v-if="g > 0" role="separator" :class="`${base}__separator`" />
          <div
            v-if="section.label"
            :id="groupLabelId(g)"
            role="presentation"
            :class="`${base}__group-label`"
          >
            {{ section.label }}
          </div>
          <ul
            :class="`${base}__list`"
            :role="grouped ? 'group' : 'none'"
            :aria-labelledby="section.label ? groupLabelId(g) : undefined"
          >
            <li
              v-for="(item, i) in section.items"
              :key="i"
              :class="`${base}__item`"
              role="none"
            >
              <component
                :is="item.href ? 'a' : 'button'"
                :href="item.href && !item.disabled ? item.href : undefined"
                :target="item.href ? item.target : undefined"
                :rel="item.href ? relFor(item) : undefined"
                :type="item.href ? undefined : 'button'"
                :class="[
                  `${base}__link`,
                  {
                    [`${base}__link--active`]: item.active,
                    [`${base}__link--danger`]: item.danger,
                    [`${base}__link--disabled`]: item.disabled,
                    [`${base}__link--rich`]: isRich(item),
                    [`${base}__link--current`]: item.current,
                  },
                ]"
                :role="isCheckable(item) ? 'menuitemcheckbox' : 'menuitem'"
                :aria-checked="isCheckable(item) ? item.checked : undefined"
                :tabindex="item.disabled ? -1 : 0"
                :aria-disabled="item.disabled || undefined"
                :aria-current="item.current ? 'true' : undefined"
                :aria-describedby="describedBy(item, g, i)"
                @click="onItemClick($event, item)"
              >
                <span
                  v-if="hasChecks"
                  :class="`${base}__checkmark`"
                  aria-hidden="true"
                  >{{ isCheckable(item) && item.checked ? '\u2713' : '' }}</span
                >
                <GTIcon
                  v-if="item.icon"
                  :name="item.icon"
                  size="sm"
                  :class="`${base}__icon`"
                />
                <template v-if="isRich(item)">
                  <GTAvatar
                    v-if="item.avatar"
                    v-bind="item.avatar"
                    size="sm"
                    decorative
                    :class="`${base}__avatar`"
                  />
                  <span :class="`${base}__text`">
                    <span :class="`${base}__label`">{{ item.label }}</span>
                    <!-- Read once, as the description, not again in the name. -->
                    <span
                      v-if="item.description"
                      :id="descId(g, i)"
                      :class="`${base}__description`"
                      aria-hidden="true"
                      >{{ item.description }}</span
                    >
                  </span>
                </template>
                <template v-else>{{ item.label }}</template>
                <!-- The hint is read as the description, not in the name. -->
                <span
                  v-if="item.hint"
                  :id="item.hintLabel ? undefined : hintId(g, i)"
                  :class="`${base}__hint`"
                  aria-hidden="true"
                  >{{ item.hint }}</span
                >
                <span v-if="item.hintLabel" :id="hintId(g, i)" hidden>{{
                  item.hintLabel
                }}</span>
                <template v-if="isRich(item)">
                  <template v-if="item.dot">
                    <span :class="`${base}__dot`" aria-hidden="true" />
                    <span class="sr-only">, {{ dotLabel }}</span>
                  </template>
                  <svg
                    v-if="item.current"
                    :class="`${base}__check`"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M3 8.5l3.2 3.2L13 4.8"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </template>
              </component>
            </li>
          </ul>
        </template>
      </div>
      <div v-if="$slots.footer" :class="`${base}__footer`">
        <slot name="footer" />
      </div>
    </div>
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
