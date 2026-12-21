<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { ClusterProps } from './types';

  withDefaults(defineProps<ClusterProps>(), {
    gap: 'md',
    align: 'center',
    justify: 'start',
    as: 'div',
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-cluster`);
</script>

<template>
  <component
    :is="as"
    :class="[
      base,
      `${base}--gap-${gap}`,
      `${base}--align-${align}`,
      `${base}--justify-${justify}`,
    ]"
  >
    <slot />
  </component>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-cluster {
    display: flex;
    flex-wrap: wrap;

    &--gap-none {
      gap: 0;
    }

    @each $size in ('xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl') {
      &--gap-#{$size} {
        gap: tokens.space($size);
      }
    }

    &--align-start {
      align-items: flex-start;
    }
    &--align-center {
      align-items: center;
    }
    &--align-end {
      align-items: flex-end;
    }
    &--align-baseline {
      align-items: baseline;
    }
    &--align-stretch {
      align-items: stretch;
    }

    &--justify-start {
      justify-content: flex-start;
    }
    &--justify-center {
      justify-content: center;
    }
    &--justify-end {
      justify-content: flex-end;
    }
    &--justify-between {
      justify-content: space-between;
    }
  }
</style>
