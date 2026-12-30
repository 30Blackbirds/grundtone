<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTButton } from '../../atoms/Button';
  import NavChevron from '../NavLink/NavChevron.vue';
  import { GTOverflowMenu } from '../OverflowMenu';
  import type { OverflowMenuItem } from '../OverflowMenu/types';
  import type { SplitButtonProps } from './types';

  const props = withDefaults(defineProps<SplitButtonProps>(), {
    items: () => [],
    groups: undefined,
    menuLabel: 'More options',
    variant: 'primary',
    size: 'md',
    disabled: false,
    menuDisabled: false,
    loading: false,
    raised: false,
    block: false,
  });

  const emit = defineEmits<{
    /** The main button was pressed */
    click: [event: MouseEvent];
    /** An action in the menu was chosen */
    select: [item: OverflowMenuItem];
  }>();

  defineSlots<{
    /** What the main button shows */
    default?: () => unknown;
  }>();

  // Attributes belong to the main button, not to the frame.
  defineOptions({ inheritAttrs: false });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-split-button`);
  const triggerClass = computed(() => {
    const btn = `${p.value}-btn`;
    const names = [btn, `${btn}--${props.variant}`, `${btn}--${props.size}`];
    if (props.raised) names.push(`${btn}--raised`);
    return names.join(' ');
  });
</script>

<template>
  <div
    :class="[
      base,
      `${base}--${variant}`,
      { [`${base}--raised`]: raised, [`${base}--block`]: block },
    ]"
  >
    <GTButton
      type="button"
      v-bind="$attrs"
      :class="`${base}__main`"
      :variant="variant"
      :size="size"
      :disabled="disabled"
      :loading="loading"
      :raised="raised"
      @click="emit('click', $event)"
    >
      <slot />
    </GTButton>
    <GTOverflowMenu
      :class="`${base}__menu`"
      :items="items"
      :groups="groups"
      :disabled="menuDisabled"
      :trigger-class="triggerClass"
      @select="emit('select', $event)"
    >
      <template #trigger>
        <span class="sr-only">{{ menuLabel }}</span>
        <NavChevron :class="`${base}__arrow`" />
      </template>
    </GTOverflowMenu>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-split-button {
    display: inline-flex;
    // The line between the halves: what is behind them.
    gap: 1px;

    &--block {
      display: flex;
    }

    &--block &__main {
      flex: 1;
    }

    // These have a line around each half, and share the one in the middle.
    &--outlined,
    &--raised,
    .buttons-raised & {
      gap: 0;
    }

    &--outlined &__menu,
    &--raised &__menu,
    .buttons-raised & &__menu {
      margin-inline-start: -1px;
    }

    &__menu {
      display: inline-flex;
    }

    .#{$prefix}-btn {
      position: relative;

      // The whole line, and the whole focus ring, over the other half.
      &:hover,
      &:focus-visible {
        z-index: 1;
      }
    }

    .#{$prefix}-btn.#{$prefix}-split-button__main {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }

    &__menu > .#{$prefix}-btn {
      padding-inline: tokens.space('sm');
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }

    &__arrow {
      flex-shrink: 0;
      width: 1em;
      height: 1em;
    }
  }
</style>
