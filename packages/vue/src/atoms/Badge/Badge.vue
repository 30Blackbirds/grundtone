<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../Icon';
  import type { BadgeProps } from './types';

  withDefaults(defineProps<BadgeProps>(), {
    variant: 'neutral',
    outlined: false,
    size: 'md',
    icon: undefined,
    dot: false,
    ariaLabel: undefined,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-badge`);
</script>

<template>
  <span
    :class="[
      base,
      `${base}--${variant}`,
      `${base}--${size}`,
      { [`${base}--outlined`]: outlined },
    ]"
    :aria-label="ariaLabel"
  >
    <span v-if="dot" :class="`${base}__dot`" aria-hidden="true" />
    <GTIcon v-if="icon" :name="icon" size="xs" :class="`${base}__icon`" />
    <slot />
  </span>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-badge {
    display: inline-flex;
    align-items: center;
    gap: tokens.space('xs');
    border-radius: tokens.radius('full');
    font-weight: tokens.font-weight('semibold');
    letter-spacing: 0.025em;
    white-space: nowrap;
    vertical-align: middle;

    &--sm {
      padding: 0.0625rem tokens.space('sm');
      font-size: tokens.font-size('xs');
      line-height: tokens.line-height('normal');
    }

    &--md {
      padding: tokens.space('xs') tokens.space('md');
      font-size: tokens.font-size('xs');
      line-height: tokens.line-height('normal');
    }

    &__dot {
      width: 0.375rem;
      height: 0.375rem;
      border-radius: tokens.radius('full');
      flex-shrink: 0;
    }

    &__icon {
      flex-shrink: 0;
    }

    &--neutral {
      // --color-text, not --color-text-secondary: text-secondary on surface-alt
      // is 4.15:1 in light mode, under AA for this small text. The grey surface
      // carries "neutral". Guarded by badge-contrast.test.ts on the built CSS.
      background: tokens.color('surface-alt');
      color: tokens.color('text');

      .#{$prefix}-badge__dot {
        background: tokens.color('text-tertiary');
      }
    }

    &--info {
      // Text is the neutral text token, not the status colour: the status colours
      // on their own 14 % tint fail AA in light mode. Tint + dot carry the status
      // (as in GTAlert). Guarded by badge-contrast.test.ts on the built CSS.
      background: color-mix(in srgb, tokens.color('info') 14%, transparent);
      color: tokens.color('text');

      .#{$prefix}-badge__dot {
        background: tokens.color('info');
      }
    }

    &--success {
      background: color-mix(in srgb, tokens.color('success') 14%, transparent);
      color: tokens.color('text');

      .#{$prefix}-badge__dot {
        background: tokens.color('success');
      }
    }

    &--warning {
      background: color-mix(in srgb, tokens.color('warning') 14%, transparent);
      color: tokens.color('text');

      .#{$prefix}-badge__dot {
        background: tokens.color('warning');
      }
    }

    &--error {
      background: color-mix(in srgb, tokens.color('error') 14%, transparent);
      color: tokens.color('text');

      .#{$prefix}-badge__dot {
        background: tokens.color('error');
      }
    }

    // An outline and not a border: the badge keeps its size, so filled and
    // outlined ones line up. After the variants, to win over their fill.
    &--outlined {
      background: transparent;
      // No fill, so the text lies on what is around it, e.g. a selected row.
      color: inherit;
      outline: 1px solid tokens.color('border-medium');
      outline-offset: -1px;

      @each $status in info, success, warning, error {
        &.#{$prefix}-badge--#{$status} {
          outline-color: tokens.color($status);
        }
      }
    }
  }
</style>
