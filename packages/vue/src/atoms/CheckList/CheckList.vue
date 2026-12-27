<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { CheckListProps } from './types';

  withDefaults(defineProps<CheckListProps>(), {
    okLabel: 'Can',
    notOkLabel: 'Cannot',
    size: 'md',
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-check-list`);
  // role="list" on the <ul>: list-style: none drops list semantics in Safari.
</script>

<template>
  <ul :class="[base, `${base}--${size}`]" role="list">
    <li
      v-for="(item, i) in items"
      :key="i"
      :class="[
        `${base}__item`,
        item.ok ? `${base}__item--ok` : `${base}__item--not-ok`,
      ]"
    >
      <svg
        :class="`${base}__icon`"
        viewBox="0 0 16 16"
        aria-hidden="true"
        focusable="false"
      >
        <path
          v-if="item.ok"
          d="M3 8.5l3.2 3.2L13 4.8"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          v-else
          d="M4 4l8 8M12 4l-8 8"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
      <span :class="`${base}__text`">
        <span class="sr-only">{{ item.ok ? okLabel : notOkLabel }}: </span
        >{{ item.text }}
      </span>
    </li>
  </ul>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-check-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: tokens.space('xs');
    color: tokens.color('text');

    &--sm {
      font-size: tokens.font-size('sm');
    }

    &--md {
      font-size: tokens.font-size('base');
    }

    &__item {
      position: relative; // holds the hidden label
      display: flex;
      align-items: flex-start;
      gap: tokens.space('sm');
      margin: 0;
      padding: 0;
      line-height: tokens.line-height('normal');

      &::before,
      &::marker {
        content: none;
      }
    }

    &__icon {
      flex-shrink: 0;
      width: 1em;
      height: 1em;
      // Centre the icon on the first line of text (line-height 1.5).
      margin-top: 0.25em;
    }

    &__item--ok &__icon {
      color: tokens.color('success');
    }

    &__item--not-ok &__icon {
      color: tokens.color('error');
    }
  }
</style>
