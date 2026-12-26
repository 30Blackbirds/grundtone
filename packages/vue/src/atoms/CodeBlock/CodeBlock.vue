<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useCopy } from '../../composables/useCopy';
  import type { CodeBlockProps } from './types';

  const props = withDefaults(defineProps<CodeBlockProps>(), {
    copyLabel: 'Copy code',
    copiedLabel: 'Copied',
    copyText: 'Copy',
    copiedText: 'Copied!',
    failedText: 'Could not copy',
    language: undefined,
    label: undefined,
    copyable: true,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-code-block`);

  const hasHeader = computed(
    () => !!props.label || !!props.language || props.copyable,
  );

  const { state, copy } = useCopy(() => props.code);

  const copyButton = computed(
    () =>
      ({
        idle: { label: props.copyLabel, text: props.copyText },
        copied: { label: props.copiedLabel, text: props.copiedText },
        failed: { label: props.failedText, text: props.failedText },
      })[state.value],
  );
</script>

<template>
  <div :class="base">
    <div v-if="hasHeader" :class="`${base}__header`">
      <span :class="`${base}__label`">{{ label || language }}</span>
      <button
        v-if="copyable"
        type="button"
        :class="`${base}__copy`"
        :aria-label="copyButton.label"
        @click="copy"
      >
        {{ copyButton.text }}
      </button>
    </div>
    <!-- In the tab order, so long lines can be scrolled with the arrow keys -->
    <pre
      :class="`${base}__pre`"
      tabindex="0"
    ><code :class="`${base}__code`">{{ code }}</code></pre>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-code-block {
    // Theme-aware, token-anchored (no hardcoded colours per the design-system
    // doctrine). A recessed surface reads as "code" in both light and dark; a
    // constant-dark variant would need dedicated `code-*` tokens.
    background: tokens.color('surface-alt');
    border: 1px solid tokens.color('border-light');
    border-radius: tokens.radius('md');
    overflow: hidden;

    &__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: tokens.space('sm');
      padding: tokens.space('xs') tokens.space('sm');
      border-block-end: 1px solid tokens.color('border-light');
    }

    &__label {
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
      font-family: tokens.font-family('mono');
    }

    &__copy {
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-light');
      border-radius: tokens.radius('sm');
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('sm');
      padding: tokens.space('xs') tokens.space('sm');
      cursor: pointer;

      &:hover {
        color: tokens.color('text');
        background: tokens.color('surface-raised');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus');
        outline-offset: 2px;
      }
    }

    &__pre {
      margin: 0;
      padding: tokens.space('md');
      overflow-x: auto;
    }

    &__code {
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('sm');
      line-height: tokens.line-height('normal');
      color: tokens.color('text');
      white-space: pre;
    }
  }
</style>
