<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { StatusLampProps, StatusLampState } from './types';

  const DEFAULT_STATE_LABELS: Record<StatusLampState, string> = {
    ok: 'OK',
    warning: 'Warning',
    error: 'Error',
    idle: 'Idle',
    busy: 'Busy',
    scheduled: 'Scheduled',
  };

  const props = withDefaults(defineProps<StatusLampProps>(), {
    state: 'idle',
    label: undefined,
    labelHidden: false,
    stateLabel: undefined,
    pulse: false,
    size: 'md',
  });

  defineSlots<{
    /** The label, instead of the `label` prop */
    default?: () => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-status-lamp`);
  const stateText = computed(
    () => props.stateLabel ?? DEFAULT_STATE_LABELS[props.state],
  );
</script>

<template>
  <span
    :class="[
      base,
      `${base}--${state}`,
      `${base}--${size}`,
      { [`${base}--pulse`]: pulse && state === 'busy' },
    ]"
  >
    <span :class="`${base}__dot`" aria-hidden="true" />
    <span
      v-if="label || $slots.default"
      :class="labelHidden ? 'sr-only' : `${base}__label`"
      ><slot>{{ label }}</slot></span
    >
    <!-- Colour alone is not a status: the state is always there in words. -->
    <span v-if="stateText" class="sr-only"
      ><template v-if="label || $slots.default">, </template
      >{{ stateText }}</span
    >
  </span>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-status-lamp {
    --gt-status-lamp-color: #{tokens.color('text-tertiary')};

    position: relative; // holds the hidden label
    display: inline-flex;
    align-items: center;
    gap: tokens.space('sm');
    color: tokens.color('text');
    font-size: tokens.font-size('sm');
    line-height: tokens.line-height('normal');

    // The rim is the state colour mixed with the text colour, so the light
    // colours (warning, info) still have an edge on a light surface.
    &__dot {
      box-sizing: border-box;
      flex-shrink: 0;
      width: 0.75rem;
      height: 0.75rem;
      background: var(--gt-status-lamp-color);
      border: tokens.border-width('thin') solid
        color-mix(
          in srgb,
          var(--gt-status-lamp-color) 50%,
          tokens.color('text')
        );
      border-radius: tokens.radius('full');
    }

    &--sm {
      gap: tokens.space('xs');
      font-size: tokens.font-size('xs');
    }

    &--sm &__dot {
      width: 0.5rem;
      height: 0.5rem;
    }

    &--ok {
      --gt-status-lamp-color: #{tokens.color('success')};
    }

    &--warning {
      --gt-status-lamp-color: #{tokens.color('warning')};
    }

    &--error {
      --gt-status-lamp-color: #{tokens.color('error')};
    }

    &--busy,
    &--scheduled {
      --gt-status-lamp-color: #{tokens.color('info')};
    }

    // Off is hollow: a difference in shape, not only in colour.
    &--idle &__dot,
    &--scheduled &__dot {
      background: transparent;
    }

    // Scheduled: hollow with a dot in the middle. The dot is all border, as
    // forced colours keep borders and drop backgrounds.
    &--scheduled &__dot {
      display: grid;
      place-content: center;

      &::after {
        content: '';
        border: 0.125rem solid;
        border-color: inherit;
        border-radius: tokens.radius('full');
      }
    }

    &--sm#{&}--scheduled &__dot::after {
      border-width: 0.0625rem;
    }

    // Same pulse as the loading placeholders, off for reduced motion.
    &--pulse &__dot {
      @include tokens.skeleton-pulse;
    }
  }
</style>
