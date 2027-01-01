<script setup lang="ts">
  import {
    type FunctionalComponent,
    computed,
    nextTick,
    onMounted,
    provide,
    reactive,
    ref,
    watch,
  } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import { GTTooltip } from '../../atoms/Tooltip';
  import type { TabItem, TabsProps } from './types';

  const props = withDefaults(defineProps<TabsProps>(), {
    modelValue: undefined,
    variant: 'underline',
    orientation: 'horizontal',
    size: 'md',
    wrap: false,
    fit: false,
    controlsNowrap: false,
    iconOnly: false,
    listPosition: 'start',
    ariaLabel: 'Tabs',
    beforeChange: undefined,
  });

  defineSlots<{
    /** One `GTTabPanel` per tab */
    default?: () => unknown;
    /** Content right after the tab list, such as a button that adds a tab */
    'after-list'?: () => unknown;
    /** Controls beside a horizontal list, such as filters; under it when narrow */
    controls?: () => unknown;
    /** Content at the end of every tab button, such as a status lamp */
    trailing?: (scope: { tab: TabItem; active: boolean }) => unknown;
  }>();

  const emit = defineEmits<{
    'update:modelValue': [id: string];
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-tabs`);
  const vertical = computed(() => props.orientation === 'vertical');

  // The tooltip opens toward the panel, where there is room.
  const tooltipPosition = computed(() => {
    if (!vertical.value) return 'top';
    return props.listPosition === 'end' ? 'left' : 'right';
  });
  // iOS drops the tap when hovering shows something within 400 ms.
  const TOOLTIP_DELAY = 500;

  const NoTooltip: FunctionalComponent = (_, { slots }) => slots.default?.();
  NoTooltip.inheritAttrs = false;

  const hidesLabel = (tab: TabItem) => props.iconOnly && !!tab.icon;

  // Internal active state — syncs with v-model or defaults to first tab
  const activeTab = ref(props.modelValue ?? props.tabs[0]?.id ?? '');

  // Counts the choices, so that a slow answer cannot undo a newer one.
  let choice = 0;

  watch(
    () => props.modelValue,
    val => {
      if (val === undefined) return;
      choice++;
      activeTab.value = val;
    },
  );

  const listRef = ref<HTMLElement | null>(null);

  /**
   * Scrolls the list, when it does not show all of the chosen tab. Never the
   * page, as `scrollIntoView` would.
   */
  function showActiveTab() {
    const list = listRef.value;
    const tab = list?.querySelector('[aria-selected="true"]');
    if (!list || !tab) return;
    const box = list.getBoundingClientRect();
    const { left, right, top, bottom } = tab.getBoundingClientRect();
    list.scrollLeft +=
      Math.min(left - box.left, 0) || Math.max(right - box.right, 0);
    list.scrollTop +=
      Math.min(top - box.top, 0) || Math.max(bottom - box.bottom, 0);
  }

  onMounted(showActiveTab);
  // The tab can also come after its id, when the tabs are loaded.
  watch(
    [activeTab, () => props.tabs.some(({ id }) => id === activeTab.value)],
    showActiveTab,
    { flush: 'post' },
  );

  const slideDirection = ref<'left' | 'right'>('right');

  provide('gt-tabs-active', activeTab);
  provide('gt-tabs-direction', slideDirection);

  // Every GTTabPanel adds its id: a tab without one must not point at it.
  const panels = reactive(new Set<string>());
  provide('gt-tabs-panels', panels);

  async function selectTab(id: string, focus = false) {
    // Also drops a pending choice when the current tab is chosen again.
    const mine = ++choice;
    if (id === activeTab.value) return;
    if (props.beforeChange) {
      const answer = await props.beforeChange(id, activeTab.value);
      if (answer === false || mine !== choice) return;
      // A dialog that asked gives focus back to the old tab as it closes.
      if (focus) await nextTick();
    }
    const ids = props.tabs.map(t => t.id);
    const oldIndex = ids.indexOf(activeTab.value);
    const newIndex = ids.indexOf(id);
    slideDirection.value = newIndex > oldIndex ? 'right' : 'left';
    activeTab.value = id;
    emit('update:modelValue', id);
    if (focus) document.getElementById(`tab-${id}`)?.focus();
  }

  function handleKeydown(event: KeyboardEvent) {
    const ids = props.tabs.map(t => t.id);
    const currentIndex = ids.indexOf(activeTab.value);
    let nextIndex: number;

    const [previousKey, nextKey] = vertical.value
      ? ['ArrowUp', 'ArrowDown']
      : ['ArrowLeft', 'ArrowRight'];

    switch (event.key) {
      case nextKey:
        event.preventDefault();
        nextIndex = (currentIndex + 1) % ids.length;
        break;
      case previousKey:
        event.preventDefault();
        nextIndex = (currentIndex - 1 + ids.length) % ids.length;
        break;
      case 'Home':
        event.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        nextIndex = ids.length - 1;
        break;
      default:
        return;
    }

    void selectTab(ids[nextIndex], true);
  }
</script>

<template>
  <div
    :class="[
      base,
      `${base}--${variant}`,
      {
        [`${base}--vertical`]: vertical,
        [`${base}--sm`]: size === 'sm',
        [`${base}--wrap`]: wrap,
        [`${base}--fit`]: fit,
        [`${base}--controls`]: $slots.controls && !vertical,
        [`${base}--controls-nowrap`]: controlsNowrap,
        [`${base}--after-list`]: $slots['after-list'],
        [`${base}--icon-only`]: iconOnly,
        [`${base}--list-end`]: vertical && listPosition === 'end',
      },
    ]"
  >
    <div
      ref="listRef"
      :class="`${base}__list`"
      role="tablist"
      :aria-label="ariaLabel"
      :aria-orientation="vertical ? 'vertical' : undefined"
      @keydown="handleKeydown"
    >
      <component
        :is="hidesLabel(tab) ? GTTooltip : NoTooltip"
        v-for="tab in tabs"
        :key="tab.id"
        :content="tab.label"
        :position="tooltipPosition"
        :delay="TOOLTIP_DELAY"
        trigger="hover"
        decorative
      >
        <button
          :id="`tab-${tab.id}`"
          type="button"
          role="tab"
          :class="[
            `${base}__tab`,
            { [`${base}__tab--active`]: activeTab === tab.id },
          ]"
          :aria-selected="activeTab === tab.id"
          :aria-controls="panels.has(tab.id) ? `panel-${tab.id}` : undefined"
          :tabindex="activeTab === tab.id ? 0 : -1"
          @click="selectTab(tab.id)"
        >
          <GTIcon
            v-if="tab.icon"
            :name="tab.icon"
            size="sm"
            :class="`${base}__icon`"
          />
          <span :class="[`${base}__label`, { 'sr-only': hidesLabel(tab) }]">{{
            tab.label
          }}</span>
          <span v-if="$slots.trailing" :class="`${base}__trailing`">
            <slot name="trailing" :tab="tab" :active="activeTab === tab.id" />
          </span>
        </button>
      </component>
    </div>
    <div v-if="$slots['after-list']" :class="`${base}__after-list`">
      <slot name="after-list" />
    </div>
    <div v-if="$slots.controls && !vertical" :class="`${base}__controls`">
      <slot name="controls" />
    </div>
    <!-- No box when horizontal without controls; the second column when vertical. -->
    <div :class="`${base}__panels`">
      <slot />
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-tabs {
    font-size: tokens.font-size('sm');
    line-height: tokens.line-height('normal');

    // Without this the component cannot shrink as a flex or grid child: a
    // min-content wide panel (such as a <pre> with long lines) would widen the
    // whole page instead.
    min-width: 0;

    &__list {
      display: flex;
      gap: 0;
      margin: 0;
      padding: 0;
      list-style: none;

      // Tabs that do not fit must scroll sideways, not widen the page. A tab
      // row has no natural maximum width (there can always be one label too
      // many), so the component handles it, not each consumer.
      overflow-x: auto;
      overscroll-behavior-x: contain;
    }

    &__tab {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      // Without this flex squashes the tabs instead of scrolling.
      flex-shrink: 0;
      gap: tokens.space('xs');
      padding: tokens.space('sm') tokens.space('md');
      min-height: 2.5rem;
      border: none;
      background: none;
      cursor: pointer;
      font-family: tokens.font-family('base');
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('medium');
      color: tokens.color('text-secondary');
      white-space: nowrap;
      transition:
        color tokens.duration('fast') tokens.ease('ease-out'),
        background tokens.duration('fast') tokens.ease('ease-out'),
        border-color tokens.duration('fast') tokens.ease('ease-out'),
        box-shadow tokens.duration('fast') tokens.ease('ease-out');

      &:hover {
        color: tokens.color('text');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
        border-radius: tokens.radius('sm');
      }
    }

    &__icon {
      flex-shrink: 0;
    }

    // Can be cut with an ellipsis in a vertical list.
    &__label {
      min-width: 0;
    }

    &__trailing {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }

    &__panels {
      display: contents;
    }

    &__panel {
      // Wide content (code blocks, tables) scrolls in its own box instead of
      // widening the panel.
      min-width: 0;
      padding-top: tokens.space('lg');
    }

    // The new panel slides in; the old one goes at once (GTTabPanel).
    &__slide-right-enter-active,
    &__slide-left-enter-active {
      transition:
        opacity tokens.duration('fast') tokens.ease('ease-out'),
        transform tokens.duration('fast') tokens.ease('ease-out');
    }

    &__slide-right-enter-from {
      opacity: 0;
      transform: translateX(16px);
    }

    &__slide-left-enter-from {
      opacity: 0;
      transform: translateX(-16px);
    }

    // Child selectors keep each variant away from tabs inside a panel; `:where`
    // keeps the weight of the rules, which consumers may override.
    // Underline
    &--underline {
      > .#{$prefix}-tabs__list {
        border-bottom: 1px solid tokens.color('border-light');
        gap: tokens.space('xs');
      }

      > :where(.#{$prefix}-tabs__list) > .#{$prefix}-tabs__tab,
      > :where(.#{$prefix}-tabs__list)
        > :where(.#{$prefix}-tooltip-trigger)
        > .#{$prefix}-tabs__tab {
        position: relative;
        padding-bottom: calc(#{tokens.space('sm')} + 2px);
        border-radius: tokens.radius('sm') tokens.radius('sm') 0 0;

        &::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background: transparent;
          transition: background tokens.duration('fast') tokens.ease('ease-out');
        }

        &--active {
          color: tokens.color('text');
          font-weight: tokens.font-weight('semibold');

          &::after {
            background: tokens.color('primary');
          }
        }
      }
    }

    // Segment
    &--segment {
      > .#{$prefix}-tabs__list {
        background: var(--gt-tabs-background, #{tokens.color('surface-alt')});
        border: var(--gt-tabs-border, 0);
        border-radius: var(--gt-tabs-radius, #{tokens.radius('lg')});
        padding: 3px;
        gap: 2px;
      }

      > :where(.#{$prefix}-tabs__list) > .#{$prefix}-tabs__tab,
      > :where(.#{$prefix}-tabs__list)
        > :where(.#{$prefix}-tooltip-trigger)
        > .#{$prefix}-tabs__tab {
        flex: 1;
        border-radius: calc(
          var(--gt-tabs-radius, #{tokens.radius('lg')}) - 2px
        );
        padding: var(
          --gt-tabs-tab-padding,
          #{tokens.space('xs') tokens.space('md')}
        );

        &--active {
          color: tokens.color('text');
          font-weight: tokens.font-weight('semibold');
          background: var(
            --gt-tabs-active-background,
            #{tokens.color('surface')}
          );
          box-shadow: var(--gt-tabs-active-shadow, #{tokens.shadow('xs')});
        }
      }
    }

    // Pill
    &--pill {
      > .#{$prefix}-tabs__list {
        gap: tokens.space('xs');
      }

      > :where(.#{$prefix}-tabs__list) > .#{$prefix}-tabs__tab,
      > :where(.#{$prefix}-tabs__list)
        > :where(.#{$prefix}-tooltip-trigger)
        > .#{$prefix}-tabs__tab {
        border-radius: tokens.radius('full');
        padding: tokens.space('xs') tokens.space('lg');

        &--active {
          color: tokens.color('on-primary');
          font-weight: tokens.font-weight('semibold');
          background: tokens.color('primary');
        }

        &:hover:not(.#{$prefix}-tabs__tab--active) {
          background: tokens.color('surface-alt');
        }
      }
    }

    // Vertical: the list in the first column, the panel in the second. Child
    // selectors keep these rules away from tabs nested inside a panel.
    &--vertical {
      display: grid;
      grid-template-columns: fit-content(40%) minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr);
      column-gap: tokens.space('md');

      > .#{$prefix}-tabs__list {
        flex-direction: column;
        min-height: 0;
        max-height: 100%;
        overflow: hidden auto;
        overscroll-behavior: contain;
      }

      > .#{$prefix}-tabs__list > .#{$prefix}-tabs__tab {
        flex: 0 0 auto;
        justify-content: flex-start;
        text-align: start;
        white-space: normal;
        overflow-wrap: anywhere;

        // At the inline end, so that trailing content forms one column, and
        // never against the label of the widest tab.
        > .#{$prefix}-tabs__trailing {
          margin-inline-start: auto;
          padding-inline-start: tokens.space('sm');
        }
      }

      > .#{$prefix}-tabs__panels {
        display: block;
        min-width: 0;
      }

      // The panel fades instead of sliding sideways.
      > .#{$prefix}-tabs__panels > .#{$prefix}-tabs__panel {
        padding-top: 0;
        transform: none;
      }
    }

    // The list may stretch to the height of the panel, so that the line runs
    // along all of it; the filled variants keep their own height.
    &--vertical#{&}--underline {
      > .#{$prefix}-tabs__list {
        border-bottom: 0;
        border-inline-end: 1px solid tokens.color('border-light');
      }

      > .#{$prefix}-tabs__list > .#{$prefix}-tabs__tab,
      > .#{$prefix}-tabs__list
        > .#{$prefix}-tooltip-trigger
        > .#{$prefix}-tabs__tab {
        padding-bottom: tokens.space('sm');
        border-start-start-radius: tokens.radius('sm');
        border-start-end-radius: 0;
        border-end-end-radius: 0;
        border-end-start-radius: tokens.radius('sm');

        &::after {
          inset-block: 0;
          inset-inline: auto 0;
          width: 2px;
          height: auto;
        }
      }
    }

    &--vertical#{&}--segment,
    &--vertical#{&}--pill {
      > .#{$prefix}-tabs__list {
        align-self: start;
      }
    }

    // The list is as high as its tabs, or scrolls when there is no room for
    // them, so that what comes after it stays in view. The second row has to be
    // a plain `1fr`: any other row takes the whole height of the panel, on top
    // of the row of the list.
    &--vertical#{&}--after-list {
      grid-template-rows: minmax(0, max-content) 1fr;

      > .#{$prefix}-tabs__after-list {
        grid-area: 2 / 1;
        min-width: 0;
      }

      > .#{$prefix}-tabs__panels {
        grid-area: 1 / 2 / span 2;
      }

      &.#{$prefix}-tabs--underline > .#{$prefix}-tabs__after-list {
        border-inline-end: 1px solid tokens.color('border-light');
      }
    }

    // The class twice, to win over the paddings of every variant.
    &#{&}--sm {
      > .#{$prefix}-tabs__list > .#{$prefix}-tabs__tab {
        min-height: 1.75rem;
        padding: 0.125rem tokens.space('sm');
      }

      &:not(.#{$prefix}-tabs--vertical)
        > .#{$prefix}-tabs__panels
        > .#{$prefix}-tabs__panel {
        padding-top: tokens.space('sm');
      }
    }

    &--segment#{&}--sm > .#{$prefix}-tabs__list > .#{$prefix}-tabs__tab {
      padding: var(--gt-tabs-tab-padding, 0.125rem #{tokens.space('sm')});
    }

    // Icons alone: square tabs. Nothing scrolls, which would cut the tooltips.
    &--icon-only > .#{$prefix}-tabs__list {
      flex-wrap: wrap;
      overflow: visible;

      > .#{$prefix}-tooltip-trigger > .#{$prefix}-tabs__tab {
        flex: none;
        min-width: 2.5rem;
        padding: tokens.space('xs');
      }
    }

    &--icon-only#{&}--vertical > .#{$prefix}-tabs__list {
      flex-wrap: nowrap;
      overflow: visible;
    }

    &--icon-only#{&}--sm
      > .#{$prefix}-tabs__list
      > .#{$prefix}-tooltip-trigger
      > .#{$prefix}-tabs__tab {
      min-width: 1.75rem;
      min-height: 1.75rem;
      padding: 0.125rem;
    }

    // The list on the other side of the panel, and its line toward the panel.
    &--vertical#{&}--list-end {
      grid-template-columns: minmax(0, 1fr) fit-content(40%);

      > .#{$prefix}-tabs__list {
        grid-area: 1 / 2;
      }

      > .#{$prefix}-tabs__after-list {
        grid-area: 2 / 2;
      }

      > .#{$prefix}-tabs__panels {
        grid-area: 1 / 1;
      }

      &.#{$prefix}-tabs--after-list > .#{$prefix}-tabs__panels {
        grid-area: 1 / 1 / span 2;
      }

      &.#{$prefix}-tabs--underline {
        > .#{$prefix}-tabs__list,
        > .#{$prefix}-tabs__after-list {
          border-inline: 1px solid tokens.color('border-light');
          border-inline-end: 0;
        }

        > .#{$prefix}-tabs__list > .#{$prefix}-tabs__tab,
        > .#{$prefix}-tabs__list
          > .#{$prefix}-tooltip-trigger
          > .#{$prefix}-tabs__tab {
          border-radius: 0;
          border-start-end-radius: tokens.radius('sm');
          border-end-end-radius: tokens.radius('sm');

          &::after {
            inset-inline: 0 auto;
          }
        }
      }
    }

    &--segment#{&}--fit > .#{$prefix}-tabs__list {
      width: fit-content;
      max-width: 100%;

      > .#{$prefix}-tabs__tab {
        flex: none;
      }
    }

    // Controls at the end of the row, or under the list when there is no room
    // for both. The list grows, except where it is only as wide as its tabs.
    &--controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      // Height to spare is left under the panel, not shared between the rows.
      align-content: flex-start;
      justify-content: space-between;
      gap: tokens.space('sm') tokens.space('md');

      > .#{$prefix}-tabs__list {
        flex: 1 1 auto;
        box-sizing: border-box;
        min-width: 0;
        max-width: 100%;
      }

      > .#{$prefix}-tabs__controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: tokens.space('sm');
        min-width: 0;
      }

      // The gap of the row is not added to the space over the panel.
      > .#{$prefix}-tabs__panels {
        display: block;
        flex: 0 0 100%;
        min-width: 0;
        margin-top: calc(-1 * #{tokens.space('sm')});
      }
    }

    &--controls-nowrap > .#{$prefix}-tabs__controls {
      flex-wrap: nowrap;

      > * {
        min-width: 0;
      }
    }

    &--segment#{&}--fit#{&}--controls > .#{$prefix}-tabs__list {
      flex-grow: 0;
    }

    &--wrap:not(#{&}--vertical) > .#{$prefix}-tabs__list {
      flex-wrap: wrap;
    }
  }
</style>
