<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-nav-list`);
  // role="list": list-style: none drops list semantics in Safari.
</script>

<template>
  <ul :class="base" role="list">
    <slot />
  </ul>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
  }
</style>
