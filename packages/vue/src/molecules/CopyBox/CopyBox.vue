<script setup lang="ts">
  import { computed, ref, useId, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import GTCopyButton from '../../atoms/CopyButton/CopyButton.vue';
  import type { CopyBoxProps } from './types';

  const props = withDefaults(defineProps<CopyBoxProps>(), {
    heading: undefined,
    hint: undefined,
    copyText: 'Copy',
    copiedText: 'Copied',
    failedText: 'Could not copy',
    failedHint: 'The text is selected. Copy it from there.',
    variant: 'primary',
  });

  const emit = defineEmits<{
    /** The value is on the clipboard. */
    copied: [value: string];
    /** The browser refused, or has no clipboard to offer. */
    failed: [value: string];
  }>();

  const base = computed(() => `${getClassPrefix()}-copy-box`);
  const headingId = `copy-box-${useId()}`;
  const button = ref<InstanceType<typeof GTCopyButton>>();
  const text = ref<HTMLElement>();
  const failed = ref(false);

  watch(
    () => props.value,
    () => (failed.value = false),
  );

  function onCopied(value: string) {
    failed.value = false;
    emit('copied', value);
  }

  function onFailed(value: string) {
    // The value may have changed, or the box gone, while the browser decided.
    if (value === props.value && text.value) {
      failed.value = true;
      getSelection()?.selectAllChildren(text.value);
    }
    emit('failed', value);
  }

  defineExpose({
    /** Move focus to the copy button. */
    focus: () => button.value?.focus(),
  });
</script>

<template>
  <div :class="base">
    <span v-if="heading" :id="headingId" :class="`${base}__heading`">{{
      heading
    }}</span>
    <div :class="`${base}__row`">
      <!-- Not <code>: the styles a page has for that would reach in here -->
      <span ref="text" :class="`${base}__value`">{{ value }}</span>
      <GTCopyButton
        ref="button"
        :class="`${base}__button`"
        :value="value"
        :copy-text="copyText"
        :copied-text="copiedText"
        :failed-text="failedText"
        :variant="variant"
        :aria-describedby="heading ? headingId : undefined"
        @copied="onCopied"
        @failed="onFailed"
      />
    </div>
    <!-- Always there, so screen readers hear the text when it comes -->
    <div role="status">
      <span v-if="failed" :class="`${base}__failed`">{{ failedHint }}</span>
    </div>
    <span v-if="hint" :class="`${base}__hint`">{{ hint }}</span>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-copy-box {
    padding: tokens.space('md');
    background: tokens.color('surface-alt');
    border: 1px solid tokens.color('border-light');
    border-radius: tokens.radius('md');
    color: tokens.color('text');
    font-family: tokens.font-family('base');
    font-size: tokens.font-size('sm');

    &__heading,
    &__failed,
    &__hint {
      display: block;
    }

    &__heading + &__row,
    &__failed,
    &__hint {
      margin-block-start: tokens.space('sm');
    }

    &__heading {
      font-size: tokens.font-size('base');
      font-weight: tokens.font-weight('semibold');
    }

    &__row {
      display: flex;
      flex-wrap: wrap;
      gap: tokens.space('sm');
      align-items: center;
    }

    // Takes the row and lets the button drop below it when there is no room.
    &__value {
      flex: 1 1 15rem;
      min-width: 0;
      padding: tokens.space('sm');
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-light');
      border-radius: tokens.radius('sm');
      color: tokens.color('text');
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('sm');
      line-height: tokens.line-height('normal');
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      // One click selects it all.
      user-select: all;
    }

    &__hint {
      color: tokens.color('text-secondary');
    }
  }
</style>
