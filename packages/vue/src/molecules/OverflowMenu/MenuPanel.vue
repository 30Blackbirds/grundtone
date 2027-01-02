<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTAvatar } from '../../atoms/Avatar';
  import { GTIcon } from '../../atoms/Icon';
  import { menuSections } from './sections';
  import { typeaheadIndex } from './typeahead';
  import type { OverflowMenuGroup, OverflowMenuItem } from './types';

  /**
   * The open menu of GTOverflowMenu and GTContextMenu: its items and the keys
   * in it. They decide when it is there, and where. The styles are in
   * OverflowMenu.vue.
   *
   * With a footer the panel holds the menu and the footer side by side in the
   * tree, so the footer is not inside role="menu".
   */
  const props = defineProps<{
    menuId: string;
    /** Id of what names the menu, or `label` when nothing on the page does. */
    labelledby?: string;
    label?: string;
    items: OverflowMenuItem[];
    groups?: OverflowMenuGroup[];
    dotLabel: string;
  }>();

  const emit = defineEmits<{ select: [item: OverflowMenuItem] }>();

  defineSlots<{ footer?: () => unknown }>();

  const base = computed(() => `${getClassPrefix()}-overflow-menu`);
  const panelRef = ref<HTMLElement | null>(null);

  /** Items with a sub-line, avatar, dot or current mark use the richer layout. */
  function isRich(item: OverflowMenuItem) {
    return !!(item.description || item.avatar || item.dot || item.current);
  }

  const grouped = computed(() => !!props.groups?.length);
  const sections = computed(() => menuSections(props));

  const enabledItems = computed(() =>
    sections.value.flatMap(section => section.items.filter(i => !i.disabled)),
  );

  /** One checkable item gives the whole menu a check column, so labels align. */
  const hasChecks = computed(() =>
    sections.value.some(section => section.items.some(isCheckable)),
  );

  function isCheckable(item: OverflowMenuItem) {
    return item.checked !== undefined && !item.href;
  }

  const descId = (g: number, i: number) => `${props.menuId}-desc-${g}-${i}`;
  const hintId = (g: number, i: number) => `${props.menuId}-hint-${g}-${i}`;
  const groupLabelId = (g: number) => `${props.menuId}-group-${g}`;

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

  // `[role^=]`: plain items and checkable ones (menuitemcheckbox).
  const enabledSelector = '[role^="menuitem"]:not([aria-disabled="true"])';

  function itemElements() {
    return Array.from(
      panelRef.value?.querySelectorAll<HTMLElement>(enabledSelector) ?? [],
    );
  }

  function focusItem(which: 'first' | 'last') {
    const items = itemElements();
    // Start on the current choice when there is one (e.g. a switcher).
    const target =
      which === 'last'
        ? items[items.length - 1]
        : (items.find(el => el.getAttribute('aria-current') === 'true') ??
          items[0]);
    target?.focus();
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
  }

  function onKeydown(ke: KeyboardEvent) {
    const items = itemElements();
    const idx = items.indexOf(document.activeElement as HTMLElement);

    switch (ke.key) {
      case ' ': {
        // Space activates a menu item; links do not do that natively.
        const el = document.activeElement as HTMLElement | null;
        if (el?.tagName === 'A' && items.includes(el)) {
          ke.preventDefault();
          el.click();
        }
        break;
      }
      case 'ArrowDown':
        ke.preventDefault();
        items[(idx + 1) % items.length]?.focus();
        break;
      case 'ArrowUp':
        ke.preventDefault();
        items[(idx - 1 + items.length) % items.length]?.focus();
        break;
      case 'Home':
        ke.preventDefault();
        items[0]?.focus();
        break;
      case 'End':
        ke.preventDefault();
        items[items.length - 1]?.focus();
        break;
      default: {
        if (idx < 0 || ke.ctrlKey || ke.metaKey || ke.altKey) return;
        const labels = enabledItems.value.map(item => item.label);
        items[typeaheadIndex(labels, idx, ke.key)]?.focus();
      }
    }
  }

  defineExpose({ focusItem, onKeydown });
</script>

<template>
  <div
    ref="panelRef"
    :id="$slots.footer ? undefined : menuId"
    :class="`${base}__panel`"
    :role="$slots.footer ? undefined : 'menu'"
    :aria-labelledby="$slots.footer ? undefined : labelledby"
    :aria-label="$slots.footer ? undefined : label"
  >
    <div
      :id="$slots.footer ? menuId : undefined"
      :class="`${base}__menu`"
      :role="$slots.footer ? 'menu' : 'none'"
      :aria-labelledby="$slots.footer ? labelledby : undefined"
      :aria-label="$slots.footer ? label : undefined"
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
</template>
