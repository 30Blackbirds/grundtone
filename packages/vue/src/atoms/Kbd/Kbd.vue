<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { describeKey, isApplePlatform, parseKeys } from '@grundtone/utils';
  import type { KbdProps } from './types';

  const props = withDefaults(defineProps<KbdProps>(), {
    label: undefined,
    keyNames: () => ({}),
    platform: 'auto',
    size: 'md',
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-kbd`);

  // SSR: the server cannot know the platform, so `auto` renders the non-Apple
  // form on the server and in the first client render (identical markup, no
  // hydration mismatch), then switches to Apple symbols after mount.
  const detectedApple = ref(false);
  onMounted(() => {
    detectedApple.value = isApplePlatform();
  });

  const apple = computed(() =>
    props.platform === 'auto'
      ? detectedApple.value
      : props.platform === 'apple',
  );

  const keys = computed(() =>
    parseKeys(props.keys).map(k => describeKey(k, apple.value, props.keyNames)),
  );

  const name = computed(
    () => props.label ?? keys.value.map(k => k.name).join(' '),
  );
</script>

<template>
  <kbd :class="[base, `${base}--${size}`]">
    <span :class="`${base}__keys`" aria-hidden="true">
      <kbd v-for="(key, i) in keys" :key="i" :class="`${base}__key`">{{
        key.symbol
      }}</kbd>
    </span>
    <span class="sr-only">{{ name }}</span>
  </kbd>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-kbd {
    position: relative; // holds the hidden label
    display: inline-flex;
    align-items: center;
    vertical-align: baseline;
    font: inherit;

    &__keys {
      display: inline-flex;
      align-items: center;
      gap: tokens.space('xs');
    }

    &__key {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.5em;
      padding: 0 tokens.space('xs');
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('medium');
      line-height: tokens.line-height('normal');
      color: tokens.color('text');
      background: tokens.color('surface-alt');
      border: tokens.border-width('thin') solid tokens.color('border-medium');
      border-bottom-width: tokens.border-width('medium');
      border-radius: tokens.radius('sm');
      white-space: nowrap;
    }

    &--md &__key {
      font-size: tokens.font-size('sm');
    }
  }
</style>
