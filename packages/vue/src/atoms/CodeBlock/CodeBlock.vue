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
    wrap: false,
  });

  const emit = defineEmits<{
    /** The code is on the clipboard */
    copied: [value: string];
    /** The browser refused the clipboard */
    failed: [value: string];
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-code-block`);

  const hasHeader = computed(
    () => !!props.label || !!props.language || props.copyable,
  );

  const { state, copy } = useCopy(() => props.code);

  async function handleCopy() {
    const value = props.code;
    if (await copy()) emit('copied', value);
    else emit('failed', value);
  }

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
  <div :class="[base, { [`${base}--wrap`]: wrap }]">
    <div v-if="hasHeader" :class="`${base}__header`">
      <span :class="`${base}__label`">{{ label || language }}</span>
      <button
        v-if="copyable"
        type="button"
        :class="`${base}__copy`"
        :aria-label="copyButton.label"
        @click="handleCopy"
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
    // A column, so that a height set on the block makes the code scroll.
    display: flex;
    flex-direction: column;
    // Theme-aware, token-anchored (no hardcoded colours per the design-system
    // doctrine). A recessed surface reads as "code" in both light and dark; a
    // constant-dark variant would need dedicated `code-*` tokens.
    background: tokens.color('surface-alt');
    border: 1px solid tokens.color('border-light');
    border-radius: tokens.radius('md');
    overflow: hidden;

    &__header {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: space-between;
      gap: tokens.space('sm');
      padding: tokens.space('xs') tokens.space('sm');
      border-block-end: 1px solid tokens.color('border-light');
    }

    // A long file name wraps, so the copy button stays in view.
    &__label {
      min-width: 0;
      overflow-wrap: anywhere;
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
      font-family: tokens.font-family('mono');
    }

    &__copy {
      flex-shrink: 0;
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
      min-height: 0;
      overflow: auto;
    }

    &__code {
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('sm');
      line-height: tokens.line-height('normal');
      color: tokens.color('text');
      white-space: pre;
    }

    &--wrap &__code {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  }
</style>
