<script setup lang="ts">
  import { computed, onMounted, ref, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { initialsFromName } from './initials';
  import type { AvatarProps } from './types';

  const props = withDefaults(defineProps<AvatarProps>(), {
    name: undefined,
    initials: undefined,
    src: undefined,
    alt: undefined,
    size: 'md',
    shape: 'circle',
    unknown: false,
    decorative: false,
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-avatar`);

  const failed = ref(false);
  const imgRef = ref<HTMLImageElement | null>(null);

  watch(
    () => props.src,
    () => {
      failed.value = false;
    },
  );

  // An image that fails before hydration has already fired its error event,
  // so the listener below never hears it. Check the element once mounted.
  onMounted(() => {
    const img = imgRef.value;
    if (img && img.complete && img.naturalWidth === 0 && img.currentSrc) {
      failed.value = true;
    }
  });

  const showImage = computed(
    () => !!props.src && !failed.value && !props.unknown,
  );
  const text = computed(() =>
    props.unknown
      ? '?'
      : (props.initials ?? initialsFromName(props.name)).slice(0, 3),
  );
  const accessibleName = computed(
    () => props.alt ?? props.name ?? props.initials ?? '',
  );

  const rootRole = computed(() =>
    props.decorative || showImage.value || !accessibleName.value
      ? undefined
      : 'img',
  );
</script>

<template>
  <span
    :class="[
      base,
      `${base}--${size}`,
      `${base}--${shape}`,
      { [`${base}--image`]: showImage, [`${base}--unknown`]: unknown },
    ]"
    :role="rootRole"
    :aria-label="rootRole ? accessibleName : undefined"
    :aria-hidden="decorative || undefined"
  >
    <img
      v-if="showImage"
      ref="imgRef"
      :class="`${base}__image`"
      :src="src"
      :alt="decorative ? '' : accessibleName"
      @error="failed = true"
    />
    <span v-else-if="text" :class="`${base}__initials`" aria-hidden="true">
      {{ text }}
    </span>
    <svg
      v-else
      :class="`${base}__fallback`"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="9" r="4" fill="currentColor" />
      <path d="M4 21a8 8 0 0 1 16 0z" fill="currentColor" />
    </svg>
  </span>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-avatar {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    vertical-align: middle;
    // 14 % primary tint with the normal text colour, as GTBadge does: the
    // status colours on their own tint fail AA, the text token does not.
    background: color-mix(in srgb, tokens.color('primary') 14%, transparent);
    color: tokens.color('text');
    font-family: tokens.font-family('base');
    font-weight: tokens.font-weight('semibold');
    line-height: 1;
    user-select: none;

    &--circle {
      border-radius: tokens.radius('full');
    }

    &--square {
      border-radius: tokens.radius('md');
    }

    &--image {
      background: tokens.color('surface-alt');
    }

    // The frame is part of the size, so it lines up with the other avatars.
    &--unknown {
      box-sizing: border-box;
      border: 1px dashed tokens.color('text-secondary');
      background: none;
      color: tokens.color('text-secondary');
    }

    &--xs {
      width: 1.5rem;
      height: 1.5rem;
      font-size: 0.625rem;
    }

    &--sm {
      width: 2rem;
      height: 2rem;
      font-size: tokens.font-size('xs');
    }

    &--md {
      width: 2.5rem;
      height: 2.5rem;
      font-size: tokens.font-size('sm');
    }

    &--lg {
      width: 3rem;
      height: 3rem;
      font-size: tokens.font-size('base');
    }

    &--xl {
      width: 4rem;
      height: 4rem;
      font-size: tokens.font-size('xl');
    }

    &__image {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &__initials {
      letter-spacing: 0.02em;
    }

    &__fallback {
      width: 60%;
      height: 60%;
      color: tokens.color('text-secondary');
    }
  }
</style>
