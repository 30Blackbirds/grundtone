<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import GTButton from '../Button/Button.vue';
  import { GTIcon } from '../Icon';
  import GTTooltip from '../Tooltip/Tooltip.vue';
  import type { IconButtonProps } from './types';

  withDefaults(defineProps<IconButtonProps>(), {
    variant: 'outlined',
    size: 'md',
    disabled: false,
    loading: false,
    tooltipPosition: 'top',
  });

  const emit = defineEmits<{
    click: [event: MouseEvent];
  }>();

  // Attributes belong to the button, not to the tooltip around it.
  defineOptions({ inheritAttrs: false });

  const base = computed(() => `${getClassPrefix()}-icon-button`);
  const button = ref<InstanceType<typeof GTButton>>();

  // iOS drops the tap when hovering shows something within 400 ms.
  const TOOLTIP_DELAY = 500;

  defineExpose({
    /** Move focus to the button. */
    focus: () => (button.value?.$el as HTMLElement | undefined)?.focus(),
  });
</script>

<template>
  <GTTooltip
    :content="label"
    :position="tooltipPosition"
    :delay="TOOLTIP_DELAY"
    trigger="hover"
  >
    <GTButton
      ref="button"
      type="button"
      v-bind="$attrs"
      :class="base"
      :variant="variant"
      :size="size"
      :disabled="disabled"
      :loading="loading"
      :aria-label="label"
      @click="emit('click', $event)"
    >
      <GTIcon :name="icon" :size="size === 'lg' ? 'md' : 'sm'" />
    </GTButton>
  </GTTooltip>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  // Two classes, to win over the padding of the sizes of GTButton.
  .#{$prefix}-btn.#{$prefix}-icon-button {
    // A square as high as a text button of the same size.
    padding: tokens.space('sm');

    &.#{$prefix}-btn--sm {
      padding: tokens.space('xs');
    }

    &.#{$prefix}-btn--lg {
      padding: tokens.space('md');
    }

    // On: filled, and down when raised. Hovering wins over every variant.
    // Without a style of its own, the pressed look is left to the consumer too.
    &[aria-pressed='true']:not(.#{$prefix}-btn--unstyled) {
      &,
      &:hover:not(:disabled, [aria-disabled='true']) {
        border-color: tokens.color('primary');
        background: tokens.color('primary');
        box-shadow: none;
        color: tokens.color('on-primary');
      }
    }

    // These are filled already: a line inside the edge.
    &.#{$prefix}-btn--primary[aria-pressed='true'],
    &.#{$prefix}-btn--negative[aria-pressed='true'] {
      &,
      &:hover:not(:disabled, [aria-disabled='true']) {
        box-shadow: inset 0 0 0 2px tokens.color('on-primary');
      }
    }

    &.#{$prefix}-btn--negative[aria-pressed='true'] {
      &,
      &:hover:not(:disabled, [aria-disabled='true']) {
        border-color: tokens.color('error');
        background: tokens.color('error');
      }
    }

    &[aria-pressed='true']:is(.#{$prefix}-btn--raised, .buttons-raised *) {
      transform: translateY(var(--button-raise, 2px));
    }

    .#{$prefix}-btn__content {
      justify-content: center;
      width: 1lh;
      height: 1lh;
    }
  }
</style>
