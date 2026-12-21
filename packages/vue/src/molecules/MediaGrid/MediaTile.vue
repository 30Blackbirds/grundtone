<script setup lang="ts">
  import { computed, useId, useSlots } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { focusToObjectPosition } from '../../atoms/FocusPoint';
  import type { MediaTileProps } from './types';

  const props = withDefaults(defineProps<MediaTileProps>(), {
    id: undefined,
    src: undefined,
    alt: '',
    focus: undefined,
    objectPosition: undefined,
    meta: undefined,
    selected: false,
    disabled: false,
    tabindex: -1,
    draggable: false,
  });

  const slots = useSlots();
  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-media-tile`);

  const uid = useId();
  const nameId = `media-tile-name-${uid}`;
  const metaId = `media-tile-meta-${uid}`;
  const badgeId = `media-tile-badge-${uid}`;

  // Name labels the option; meta and badge describe it, so a screen reader
  // reads "name, selected, …" and then the details.
  // A focal point wins over a plain object-position string; with neither the
  // image keeps the browser default (centred).
  const imagePosition = computed(() =>
    props.focus ? focusToObjectPosition(props.focus) : props.objectPosition,
  );

  const describedBy = computed(() => {
    const ids = [props.meta ? metaId : '', slots.badge ? badgeId : ''].filter(
      Boolean,
    );
    return ids.length ? ids.join(' ') : undefined;
  });
</script>

<template>
  <div
    :id="id"
    :class="[
      base,
      {
        [`${base}--selected`]: selected,
        [`${base}--disabled`]: disabled,
      },
    ]"
    role="option"
    :tabindex="tabindex"
    :aria-selected="selected ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-labelledby="nameId"
    :aria-describedby="describedBy"
    :draggable="draggable && !disabled ? 'true' : undefined"
  >
    <div :class="`${base}__preview`">
      <img
        v-if="src"
        :class="`${base}__image`"
        :src="src"
        :alt="alt"
        :style="imagePosition ? { objectPosition: imagePosition } : undefined"
        loading="lazy"
        draggable="false"
      />
      <span v-else :class="`${base}__icon`" aria-hidden="true">
        <slot name="icon">
          <svg viewBox="0 0 24 24" focusable="false">
            <path
              d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              d="M14 2v6h6"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </svg>
        </slot>
      </span>
      <span v-if="$slots.badge" :id="badgeId" :class="`${base}__badge`">
        <slot name="badge" />
      </span>
      <span :class="`${base}__check`" aria-hidden="true">
        <svg viewBox="0 0 16 16" focusable="false">
          <path
            d="M3.5 8.5l3 3 6-7"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </div>
    <div :class="`${base}__body`">
      <span :id="nameId" :class="`${base}__name`">{{ name }}</span>
      <span v-if="meta" :id="metaId" :class="`${base}__meta`">{{ meta }}</span>
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-media-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
    border: 1px solid tokens.color('border-medium');
    border-radius: tokens.radius('md');
    background: tokens.color('surface');
    color: tokens.color('text');
    cursor: pointer;
    user-select: none;
    transition:
      border-color tokens.duration('fast') tokens.ease('ease'),
      box-shadow tokens.duration('fast') tokens.ease('ease');

    &:hover {
      border-color: tokens.color('primary');
    }

    &:focus-visible {
      @include tokens.focus;
    }

    // Selected: a thicker primary ring and a check mark, never colour alone.
    // The preview paints over an inset shadow on the tile, so the ring is an
    // overlay on top of it. Its inner edge is a surface line, which keeps the
    // ring visible on light and dark images alike. It takes no space.
    &--selected {
      border-color: tokens.color('primary');

      &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: calc(#{tokens.radius('md')} - 1px);
        box-shadow:
          inset 0 0 0 2px tokens.color('primary'),
          inset 0 0 0 4px tokens.color('surface');
        pointer-events: none;
      }
    }

    &--disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &__preview {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 4 / 3;
      background: tokens.color('surface-alt');
      overflow: hidden;
    }

    &__image {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &__icon {
      display: inline-flex;
      width: 2.5rem;
      height: 2.5rem;
      color: tokens.color('text-secondary');

      svg {
        width: 100%;
        height: 100%;
      }
    }

    &__badge {
      position: absolute;
      inset-block-end: tokens.space('xs');
      inset-inline-start: tokens.space('xs');
    }

    &__check {
      position: absolute;
      inset-block-start: tokens.space('xs');
      inset-inline-end: tokens.space('xs');
      display: none;
      align-items: center;
      justify-content: center;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: tokens.radius('full');
      background: tokens.color('primary');
      color: tokens.color('on-primary');
      // A surface ring keeps the disc visible on any image (3:1) and apart
      // from the focus outline, which sits on the tile edge.
      box-shadow: 0 0 0 2px tokens.color('surface');

      svg {
        width: 1rem;
        height: 1rem;
      }
    }

    &--selected &__check {
      display: inline-flex;
    }

    &__body {
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
      padding: tokens.space('sm');
      min-width: 0;
    }

    &__name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('medium');
    }

    &__meta {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: tokens.font-size('xs');
      color: tokens.color('text-secondary');
    }
  }
</style>
