<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useCopy } from '../../composables/useCopy';
  import GTButton from '../Button/Button.vue';
  import type { CopyButtonProps } from './types';

  const props = withDefaults(defineProps<CopyButtonProps>(), {
    copyText: 'Copy',
    copiedText: 'Copied',
    failedText: 'Could not copy',
    variant: 'outlined',
    size: 'md',
  });

  const emit = defineEmits<{
    /** The value is on the clipboard. */
    copied: [value: string];
    /** The browser refused, or has no clipboard to offer. */
    failed: [value: string];
  }>();

  // Attributes belong to the button, not to the wrapper around it.
  defineOptions({ inheritAttrs: false });

  const base = computed(() => `${getClassPrefix()}-copy-button`);
  const button = ref<InstanceType<typeof GTButton>>();
  const { state, copy } = useCopy(() => props.value);

  const result = computed(
    () =>
      ({ idle: '', copied: props.copiedText, failed: props.failedText })[
        state.value
      ],
  );

  async function onClick() {
    const { value } = props;
    if (await copy()) emit('copied', value);
    else emit('failed', value);
  }

  defineExpose({
    /** Move focus to the button. */
    focus: () => (button.value?.$el as HTMLElement | undefined)?.focus(),
  });
</script>

<template>
  <span :class="base">
    <GTButton
      ref="button"
      type="button"
      :variant="variant"
      :size="size"
      v-bind="$attrs"
      @click="onClick"
    >
      {{ result || copyText }}
    </GTButton>
    <!-- A new name on the focused button is not read out by itself -->
    <span class="sr-only" role="status">{{ result }}</span>
  </span>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-copy-button {
    position: relative;
    display: inline-flex;
  }
</style>
