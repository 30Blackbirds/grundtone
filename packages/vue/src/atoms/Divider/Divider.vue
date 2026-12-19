<script setup lang="ts">
  import { computed, useSlots } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { DividerProps } from './types';

  const props = withDefaults(defineProps<DividerProps>(), {
    label: undefined,
    spacing: 'md',
  });

  const slots = useSlots();
  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-divider`);
  // With a label the element is NOT role="separator": a separator's children
  // are presentational, so the label would be hidden from assistive
  // technology. The lines are pseudo-elements and are never read.
  const hasLabel = computed(() => !!slots.default || !!props.label);
</script>

<template>
  <div
    v-if="hasLabel"
    :class="[base, `${base}--labelled`, `${base}--space-${spacing}`]"
  >
    <span :class="`${base}__label`">
      <slot>{{ label }}</slot>
    </span>
  </div>
  <hr v-else :class="[base, `${base}--space-${spacing}`]" />
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-divider {
    display: block;
    width: 100%;
    height: 0;
    border: 0;
    border-top: 1px solid tokens.color('border-light');

    &--labelled {
      display: flex;
      align-items: center;
      gap: tokens.space('md');
      height: auto;
      border-top: 0;
      color: tokens.color('text');
      font-size: tokens.font-size('sm');
      line-height: tokens.line-height('normal');
      text-align: center;

      &::before,
      &::after {
        content: '';
        flex: 1 1 0;
        border-top: 1px solid tokens.color('border-light');
      }
    }

    &__label {
      flex: 0 1 auto;
    }

    &--space-none {
      margin-block: 0;
    }

    @each $size in ('xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl') {
      &--space-#{$size} {
        margin-block: tokens.space($size);
      }
    }
  }
</style>
