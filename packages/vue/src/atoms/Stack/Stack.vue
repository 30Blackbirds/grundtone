<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { StackProps } from './types';

  const props = withDefaults(defineProps<StackProps>(), {
    gap: 'md',
    as: 'div',
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-stack`);

  // Safari drops the list semantics of a list without markers.
  const role = computed(() =>
    props.as === 'ul' || props.as === 'ol' ? 'list' : undefined,
  );
</script>

<template>
  <component :is="as" :role="role" :class="[base, `${base}--gap-${gap}`]">
    <slot />
  </component>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  // As a list: no markers, no indent, and the gap instead of the base item
  // margin. Element specificity, so utilities on the list or its items win.
  :is(ul, ol):where(.#{$prefix}-stack) {
    @include tokens.unstyled-list($reset-items: true);
  }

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
