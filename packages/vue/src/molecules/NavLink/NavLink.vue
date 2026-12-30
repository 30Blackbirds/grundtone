<script setup lang="ts">
  import { computed, ref, useId, useSlots, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import NavChevron from './NavChevron.vue';
  import type { NavLinkItem, NavLinkProps } from './types';

  const props = withDefaults(defineProps<NavLinkProps>(), {
    label: undefined,
    href: undefined,
    to: undefined,
    as: undefined,
    icon: undefined,
    current: false,
    dot: false,
    dotLabel: 'new activity',
    children: undefined,
    collapsible: true,
    expanded: undefined,
    toggleLabel: 'Submenu',
    currentType: 'page',
  });

  const emit = defineEmits<{
    'update:expanded': [expanded: boolean];
  }>();

  const slots = useSlots();
  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-nav-link`);

  const uid = useId();
  const linkId = `nav-link-${uid}`;
  const subId = `nav-link-sub-${uid}`;
  const toggleTextId = `nav-link-toggle-${uid}`;

  function containsCurrent(items: NavLinkItem[] | undefined): boolean {
    return !!items?.some(i => i.current || containsCurrent(i.children));
  }

  const hasChildren = computed(
    () => !!props.children?.length || !!slots.children,
  );
  const hasCurrentChild = computed(() => containsCurrent(props.children));

  const isExpanded = ref(props.expanded ?? hasCurrentChild.value);
  watch(
    () => props.expanded,
    v => {
      if (v !== undefined) isExpanded.value = v;
    },
  );

  const isOpen = computed(() => !props.collapsible || isExpanded.value);

  function toggle() {
    isExpanded.value = !isExpanded.value;
    emit('update:expanded', isExpanded.value);
  }

  // The name of a group that is always open leads nowhere of its own. `as` still
  // counts for the sub-items, so a router link there needs no `as` of its own.
  const isHeading = computed(
    () =>
      hasChildren.value &&
      !props.collapsible &&
      !props.href &&
      props.to === undefined &&
      props.as !== 'button',
  );
  const tag = computed(() => (isHeading.value ? 'span' : (props.as ?? 'a')));

  const linkAttrs = computed(() => {
    const attrs: Record<string, unknown> = {};
    // A button that does something in place must not submit a form around it.
    if (tag.value === 'button') attrs.type = 'button';
    if (props.href) attrs.href = props.href;
    if (props.to !== undefined) {
      // A plain <a> cannot route; a string `to` still works as its href.
      if (tag.value === 'a') {
        if (!props.href && typeof props.to === 'string') attrs.href = props.to;
      } else {
        attrs.to = props.to;
      }
    }
    return attrs;
  });

  function childProps(child: NavLinkItem) {
    return {
      label: child.label,
      href: child.href,
      to: child.to,
      as: child.as ?? props.as,
      icon: child.icon,
      current: child.current,
      dot: child.dot,
      dotLabel: props.dotLabel,
      toggleLabel: props.toggleLabel,
      currentType: props.currentType,
      children: child.children,
      collapsible: child.collapsible,
    };
  }
</script>

<template>
  <li
    :class="[
      base,
      {
        [`${base}--current`]: current,
        [`${base}--has-current`]: hasCurrentChild,
        [`${base}--expanded`]: hasChildren && isOpen,
      },
    ]"
  >
    <div :class="`${base}__row`">
      <component
        :is="tag"
        :id="linkId"
        v-bind="linkAttrs"
        :class="`${base}__link`"
        :aria-current="current ? currentType : undefined"
      >
        <GTIcon v-if="icon" :name="icon" size="sm" :class="`${base}__icon`" />
        <span :class="`${base}__label`">
          <slot>{{ label }}</slot>
        </span>
        <template v-if="dot">
          <span :class="`${base}__dot`" aria-hidden="true" />
          <span class="sr-only">, {{ dotLabel }}</span>
        </template>
      </component>
      <button
        v-if="hasChildren && collapsible"
        type="button"
        :class="`${base}__toggle`"
        :aria-expanded="isExpanded ? 'true' : 'false'"
        :aria-controls="subId"
        :aria-labelledby="`${toggleTextId} ${linkId}`"
        @click="toggle"
      >
        <span :id="toggleTextId" class="sr-only">{{ toggleLabel }}</span>
        <NavChevron :class="`${base}__chevron`" />
      </button>
      <slot name="actions" />
    </div>
    <ul
      v-if="hasChildren"
      v-show="isOpen"
      :id="subId"
      :class="`${base}__sub`"
      role="list"
      :aria-labelledby="collapsible ? undefined : linkId"
    >
      <slot name="children">
        <NavLink
          v-for="(child, i) in children"
          :key="i"
          v-bind="childProps(child)"
        />
      </slot>
    </ul>
  </li>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-nav-link {
    margin: 0;
    padding: 0;
    list-style: none;

    &::before,
    &::marker {
      content: none;
    }

    &__row {
      display: flex;
      align-items: center;
      gap: 0.125rem;
    }

    &__link {
      position: relative;
      display: flex;
      flex: 1 1 auto;
      min-width: 0;
      min-height: 2.5rem;
      align-items: center;
      gap: tokens.space('sm');
      padding: tokens.space('xs') tokens.space('md');
      border-radius: tokens.radius('md');
      color: tokens.color('text');
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('medium');
      line-height: tokens.line-height('normal');
      text-decoration: none;
      transition: background-color tokens.duration('fast') tokens.ease('ease');

      &:hover {
        background: tokens.color('surface-alt');
        color: tokens.color('text');
      }

      &:focus-visible {
        @include tokens.focus;
      }
    }

    &__icon {
      flex-shrink: 0;
    }

    &__label {
      flex: 1 1 auto;
      min-width: 0;
      overflow-wrap: anywhere;
    }

    &__dot {
      flex-shrink: 0;
      width: 0.5rem;
      height: 0.5rem;
      border-radius: tokens.radius('full');
      background: tokens.color('primary');
    }

    // Current page: tint, weight and an inset bar, so it never relies on
    // colour alone.
    &--current > &__row > &__link {
      background: color-mix(in srgb, tokens.color('primary') 12%, transparent);
      color: tokens.color('text');
      font-weight: tokens.font-weight('semibold');
      box-shadow: inset 3px 0 0 tokens.color('primary');
    }

    &--has-current > &__row > &__link {
      font-weight: tokens.font-weight('semibold');
    }

    &__toggle {
      position: relative; // holds the hidden label
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      padding: 0;
      border: 0;
      border-radius: tokens.radius('md');
      background: none;
      color: tokens.color('text');
      cursor: pointer;

      &:hover {
        background: tokens.color('surface-alt');
      }

      &:focus-visible {
        @include tokens.focus;
      }
    }

    &__chevron {
      width: 1rem;
      height: 1rem;
    }

    &--expanded > &__row &__chevron {
      transform: rotate(180deg);
    }

    @media (prefers-reduced-motion: no-preference) {
      &__chevron {
        transition: transform tokens.duration('fast') tokens.ease('ease');
      }
    }

    &__sub {
      list-style: none;
      margin: 0.125rem 0 0;
      padding: 0 0 0 tokens.space('lg');
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
    }
  }

  // Router components render an <a> of their own; keep the link colour.
  a.#{$prefix}-nav-link__link {
    color: tokens.color('text');
  }

  // The name of a group that is always open: no link, so no hover.
  span.#{$prefix}-nav-link__link:hover {
    background: none;
  }

  // Rendered `as="button"` (an item that acts in place): drop the UA styles.
  button.#{$prefix}-nav-link__link {
    width: 100%;
    border: 0;
    background: none;
    font-family: inherit;
    text-align: start;
    cursor: pointer;
  }
</style>
