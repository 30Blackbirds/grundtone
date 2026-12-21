<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import type { EmptyStateProps } from './types';

  const props = withDefaults(defineProps<EmptyStateProps>(), {
    text: undefined,
    icon: undefined,
    headingLevel: 2,
    live: false,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-empty-state`);
  const headingTag = computed(() => `h${props.headingLevel}`);
  // role="status" is opt-in (`live`): a status region inserted on page load
  // would interrupt the page being read, and empty-on-load is the common case.
</script>

<template>
  <div :class="base" :role="live ? 'status' : undefined">
    <span
      v-if="icon || $slots.icon"
      :class="`${base}__icon`"
      aria-hidden="true"
    >
      <slot name="icon">
        <GTIcon :name="icon" size="xl" />
      </slot>
    </span>
    <component :is="headingTag" :class="`${base}__title`">
      {{ title }}
    </component>
    <p v-if="text" :class="`${base}__text`">{{ text }}</p>
    <div v-if="$slots.default" :class="`${base}__actions`">
      <slot />
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: tokens.space('sm');
    padding: tokens.space('xl') tokens.space('md');
    text-align: center;
    color: tokens.color('text');

    &__icon {
      display: inline-flex;
      color: tokens.color('text-tertiary');
    }

    &__title {
      margin: 0;
      font-size: tokens.font-size('lg');
      font-weight: tokens.font-weight('semibold');
      line-height: tokens.line-height('tight');
    }

    &__text {
      margin: 0;
      max-width: 48ch;
      font-size: tokens.font-size('sm');
      line-height: tokens.line-height('normal');
      color: tokens.color('text-secondary');
    }

    &__actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: tokens.space('sm');
      margin-top: tokens.space('sm');
    }
  }
</style>
