<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { useFileDrop } from '../../composables/useFileDrop';
  import type { DropZoneProps } from './types';

  const props = withDefaults(defineProps<DropZoneProps>(), {
    accept: undefined,
    disabled: false,
    as: 'div',
  });

  const emit = defineEmits<{
    files: [files: File[]];
    rejected: [files: File[]];
  }>();

  defineSlots<{
    default?: (props: { dragging: boolean }) => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-drop-zone`);

  const { dragging, handlers } = useFileDrop({
    accept: () => props.accept,
    disabled: () => props.disabled,
    onFiles: files => emit('files', files),
    onRejected: files => emit('rejected', files),
  });
</script>

<template>
  <component
    :is="as"
    :class="[
      base,
      {
        [`${base}--dragging`]: dragging,
        [`${base}--disabled`]: disabled,
      },
    ]"
    v-on="handlers"
  >
    <slot :dragging="dragging" />
  </component>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-drop-zone {
    position: relative;
    border-radius: tokens.radius('md');

    // Dashed outline and a light tint, so the state is not colour alone.
    &--dragging {
      outline: 2px dashed tokens.color('primary');
      outline-offset: 2px;
      background: color-mix(in srgb, tokens.color('primary') 6%, transparent);
    }
  }
</style>
