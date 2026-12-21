<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { PageHeaderProps } from './types';

  const props = withDefaults(defineProps<PageHeaderProps>(), {
    title: undefined,
    description: undefined,
    level: 1,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-page-header`);
  const heading = computed(() => `h${props.level}`);
</script>

<template>
  <header :class="base">
    <div :class="`${base}__text`">
      <component
        :is="heading"
        v-if="$slots.title || title"
        :class="`${base}__title`"
      >
        <slot name="title">{{ title }}</slot>
      </component>
      <p
        v-if="$slots.description || description"
        :class="`${base}__description`"
      >
        <slot name="description">{{ description }}</slot>
      </p>
    </div>
    <div v-if="$slots.default" :class="`${base}__actions`">
      <slot />
    </div>
  </header>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-page-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: tokens.space('md');

    &__text {
      flex: 1 1 16rem;
      min-width: 0;
    }

    &__title {
      margin: 0;
      font-family: tokens.font-family('heading');
      font-size: tokens.font-size('2xl');
      font-weight: tokens.font-weight('semibold');
      line-height: tokens.line-height('tight');
      color: tokens.color('text');
    }

    &__description {
      margin: tokens.space('xs') 0 0;
      color: tokens.color('text-secondary');
    }

    &__actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: tokens.space('sm');
    }
  }
</style>
