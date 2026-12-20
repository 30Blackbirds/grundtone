<script setup lang="ts">
  import { computed, ref, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { FocusPointProps, FocusPointValue } from './types';

  const props = withDefaults(defineProps<FocusPointProps>(), {
    modelValue: null,
    alt: '',
    label: 'Fokuspunkt',
    hint: 'Klik på billedet for at sætte fokuspunktet. Flyt det med piletasterne (Skift for større skridt), og fjern det med Delete.',
    disabled: false,
    valueText: (v: FocusPointValue | null) =>
      v
        ? `${Math.round(v.x * 100)} % fra venstre, ${Math.round(v.y * 100)} % fra toppen`
        : 'Intet fokuspunkt',
    id: undefined,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: FocusPointValue | null];
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-focus-point`);
  const inputBase = computed(() => `${p.value}-input`);

  const uid = useId();
  const controlId = computed(() => props.id ?? `focus-point-${uid}`);
  const labelId = `focus-point-label-${uid}`;
  const hintId = `focus-point-hint-${uid}`;

  const controlRef = ref<HTMLElement | null>(null);

  const SMALL = 0.01;
  const LARGE = 0.1;
  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  // Four decimals: enough for any image, and 0.01 steps do not drift.
  const round = (n: number) => Math.round(n * 10000) / 10000;

  function set(value: FocusPointValue | null) {
    emit(
      'update:modelValue',
      value ? { x: round(clamp(value.x)), y: round(clamp(value.y)) } : null,
    );
  }

  function onClick(e: MouseEvent) {
    if (props.disabled) return;
    const rect = controlRef.value?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    set({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }

  function onKeydown(e: KeyboardEvent) {
    if (props.disabled) return;
    const step = e.shiftKey ? LARGE : SMALL;
    const from = props.modelValue ?? { x: 0.5, y: 0.5 };
    let dx = 0;
    let dy = 0;
    switch (e.key) {
      case 'ArrowLeft':
        dx = -step;
        break;
      case 'ArrowRight':
        dx = step;
        break;
      case 'ArrowUp':
        dy = -step;
        break;
      case 'ArrowDown':
        dy = step;
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (!props.modelValue) set(from);
        return;
      case 'Delete':
      case 'Backspace':
        e.preventDefault();
        if (props.modelValue) set(null);
        return;
      default:
        return;
    }
    e.preventDefault();
    // With no point yet, the first arrow places it in the centre and moves it.
    set({ x: from.x + dx, y: from.y + dy });
  }

  const markerStyle = computed(() =>
    props.modelValue
      ? {
          left: `${clamp(props.modelValue.x) * 100}%`,
          top: `${clamp(props.modelValue.y) * 100}%`,
        }
      : undefined,
  );

  const valueNow = computed(() =>
    props.modelValue ? Math.round(clamp(props.modelValue.x) * 100) : undefined,
  );
</script>

<template>
  <div :class="[base, { [`${base}--disabled`]: disabled }]">
    <span v-if="label" :id="labelId" :class="`${inputBase}-label`">
      {{ label }}
    </span>
    <p v-if="hint" :id="hintId" :class="`${inputBase}-hint`">
      {{ hint }}
    </p>
    <div :class="`${base}__frame`">
      <img :class="`${base}__image`" :src="src" :alt="alt" draggable="false" />
      <!-- One focusable slider for both axes; aria-valuetext carries x and y.
           The image stays outside it: a slider's children are presentational,
           and the image's alt text must still be read. -->
      <div
        :id="controlId"
        ref="controlRef"
        :class="`${base}__control`"
        role="slider"
        tabindex="0"
        :aria-labelledby="label ? labelId : undefined"
        :aria-describedby="hint ? hintId : undefined"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="valueNow"
        :aria-valuetext="valueText(modelValue)"
        :aria-readonly="disabled ? 'true' : undefined"
        @click="onClick"
        @keydown="onKeydown"
      >
        <span
          v-if="modelValue"
          :class="`${base}__marker`"
          :style="markerStyle"
          aria-hidden="true"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-focus-point {
    display: flex;
    flex-direction: column;
    gap: tokens.space('xs');

    &__frame {
      position: relative;
      display: inline-block;
      align-self: flex-start;
      max-width: 100%;
      line-height: 0;
      border-radius: tokens.radius('md');
      overflow: hidden;
      background: tokens.color('surface-alt');
    }

    &__image {
      display: block;
      max-width: 100%;
      height: auto;
      user-select: none;
    }

    &__control {
      position: absolute;
      inset: 0;
      cursor: crosshair;
      border-radius: inherit;

      &:focus-visible {
        outline: 3px solid tokens.color('focus');
        outline-offset: -3px;
      }
    }

    &--disabled &__control {
      cursor: default;
    }

    // A ring in two colours, so it shows on light and dark photos alike.
    &__marker {
      position: absolute;
      width: 1.5rem;
      height: 1.5rem;
      border: 2px solid tokens.color('on-primary');
      border-radius: tokens.radius('full');
      box-shadow:
        0 0 0 2px tokens.color('primary'),
        inset 0 0 0 2px tokens.color('primary');
      transform: translate(-50%, -50%);
      pointer-events: none;

      &::after {
        content: '';
        position: absolute;
        inset: 50% auto auto 50%;
        width: 0.25rem;
        height: 0.25rem;
        border-radius: tokens.radius('full');
        background: tokens.color('primary');
        transform: translate(-50%, -50%);
      }
    }
  }
</style>
