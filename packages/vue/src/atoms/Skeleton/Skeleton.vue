<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { SkeletonProps } from './types';

  const props = withDefaults(defineProps<SkeletonProps>(), {
    shape: 'text',
    lines: 1,
    width: undefined,
    height: undefined,
  });

  // Hidden from screen readers: the element around it says that it is loading.
  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-skeleton`);
  const bars = computed(() => (props.shape === 'text' ? props.lines : 1));
</script>

<template>
  <span
    :class="[base, `${base}--${shape}`]"
    :style="{ width }"
    aria-hidden="true"
  >
    <span
      v-for="n in bars"
      :key="n"
      :class="`${base}__bar`"
      :style="shape === 'block' ? { height } : undefined"
    />
  </span>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-skeleton {
    display: block;
    width: 100%;
    max-width: 100%;

    // The text colour at low strength, as in GTTable, so it shows on any
    // surface in light and dark.
    &__bar {
      display: block;
      background: color-mix(in oklch, tokens.color('text') 10%, transparent);
      border-radius: tokens.radius('sm');

      @include tokens.skeleton-pulse;
    }

    // Takes the height of a line of the text around it, so that the page does
    // not move when the text comes.
    &--text &__bar {
      height: 0.75em;
      margin-block: calc((#{tokens.line-height('normal')} * 1em - 0.75em) / 2);

      &:last-child:not(:first-child) {
        width: 60%;
      }
    }

    // Not collapsed between lines: each bar keeps the height of its line.
    &--text {
      display: flex;
      flex-direction: column;
    }

    &--block &__bar {
      height: 6rem;
      border-radius: tokens.radius('md');
    }

    &--circle {
      flex-shrink: 0;
      width: 2.5rem;
    }

    &--circle &__bar {
      aspect-ratio: 1;
      border-radius: tokens.radius('full');
    }
  }
</style>
