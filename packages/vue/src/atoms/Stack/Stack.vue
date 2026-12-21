<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { StackProps } from './types';

  withDefaults(defineProps<StackProps>(), {
    gap: 'md',
    as: 'div',
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-stack`);
</script>

<template>
  <component :is="as" :class="[base, `${base}--gap-${gap}`]">
    <slot />
  </component>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-stack {
    display: flex;
    flex-direction: column;

    &--gap-none {
      gap: 0;
    }

    @each $size in ('xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl') {
      &--gap-#{$size} {
        gap: tokens.space($size);
      }
    }
  }
</style>
