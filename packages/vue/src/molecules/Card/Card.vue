<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import type { CardProps } from './types';

  const props = withDefaults(defineProps<CardProps>(), {
    variant: 'raised',
    nav: false,
    href: undefined,
    external: false,
    horizontal: false,
    subheading: undefined,
    headingLevel: 3,
    titleNote: undefined,
    image: undefined,
    imageAlt: undefined,
    imageAspect: undefined,
    ariaLabel: undefined,
    closable: false,
    closeLabel: 'Close',
    closePosition: 'end',
    closeIcon: 'cross',
    titleAlign: 'start',
    fill: false,
  });

  const emit = defineEmits<{ close: [] }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-card`);
  const isWindow = computed(() => props.variant === 'window');
  const titleCentered = computed(
    () => isWindow.value && props.titleAlign === 'center',
  );
  // A nav card is one link already, so its title bar has no controls.
  const closes = computed(() => props.closable && !props.nav);
  // Markup order is visual order, so Tab follows what is on screen. A centred
  // title has room for one element on each side.
  const titlebarParts = computed(() => {
    if (!closes.value) return ['title', 'actions'];
    if (props.closePosition === 'start') return ['close', 'title', 'actions'];
    return titleCentered.value
      ? ['actions', 'title', 'close']
      : ['title', 'actions', 'close'];
  });
</script>

<template>
  <component
    :is="nav ? 'a' : 'article'"
    :href="nav ? href : undefined"
    :target="nav && external ? '_blank' : undefined"
    :rel="nav && external ? 'noopener noreferrer' : undefined"
    :class="[
      base,
      `${base}--${variant}`,
      { [`${base}--nav`]: nav },
      { [`${base}--horizontal`]: horizontal },
      { [`${base}--title-center`]: titleCentered },
      { [`${base}--fill`]: isWindow && fill },
    ]"
    :aria-label="ariaLabel"
  >
    <div v-if="isWindow" :class="`${base}__titlebar`">
      <template v-for="part in titlebarParts" :key="part">
        <div
          v-if="part === 'title' && titleNote"
          :class="`${base}__title-group`"
        >
          <component :is="`h${headingLevel}`" :class="`${base}__title`">
            {{ title }}
          </component>
          <span :class="`${base}__title-note`">{{ titleNote }}</span>
        </div>
        <component
          :is="`h${headingLevel}`"
          v-else-if="part === 'title'"
          :class="`${base}__title`"
        >
          {{ title }}
        </component>
        <div
          v-else-if="part === 'actions' && $slots.titlebar && !nav"
          :class="`${base}__titlebar-actions`"
        >
          <slot name="titlebar" />
        </div>
        <button
          v-else-if="part === 'close'"
          :class="[
            `${base}__close`,
            { [`${base}__close--box`]: closeIcon === 'box' },
          ]"
          type="button"
          :aria-label="closeLabel"
          @click="emit('close')"
        >
          <template v-if="closeIcon !== 'box'">&times;</template>
        </button>
      </template>
    </div>

    <div v-if="$slots.media || image" :class="`${base}__media`">
      <slot name="media">
        <img
          :src="image"
          :alt="imageAlt || ''"
          :style="imageAspect ? { aspectRatio: imageAspect } : undefined"
        />
      </slot>
    </div>

    <div :class="`${base}__content`">
      <span v-if="subheading" :class="`${base}__subheading`">
        {{ subheading }}
      </span>
      <div v-if="$slots.icon && !isWindow" :class="`${base}__heading`">
        <span :class="`${base}__icon`" aria-hidden="true">
          <slot name="icon" />
        </span>
        <component :is="`h${headingLevel}`" :class="`${base}__title`">
          {{ title }}
        </component>
      </div>
      <component
        :is="`h${headingLevel}`"
        v-else-if="!isWindow"
        :class="`${base}__title`"
      >
        {{ title }}
      </component>
      <div v-if="$slots.default" :class="`${base}__body`">
        <slot />
      </div>
      <div v-if="$slots.footer" :class="`${base}__footer`">
        <slot name="footer" />
      </div>
    </div>

    <GTIcon
      v-if="nav"
      :name="external ? 'external-link' : 'arrow-right'"
      size="sm"
      :class="`${base}__arrow`"
    />
  </component>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-card {
    display: flex;
    flex-direction: column;
    border-radius: tokens.radius('lg');
    background: tokens.color('surface-raised');
    overflow: hidden;

    &__media {
      aspect-ratio: 16 / 9;

      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    &__content {
      display: flex;
      flex-direction: column;
      gap: tokens.space('xs');
      padding: tokens.space('lg');
    }

    &__subheading {
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('medium');
      color: tokens.color('text-secondary');
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    &__title {
      font-size: tokens.font-size('lg');
      font-weight: tokens.font-weight('semibold');
      line-height: tokens.line-height('tight');
      margin: 0;
    }

    // Icon and title on one line
    &__heading {
      display: flex;
      align-items: flex-start;
      gap: tokens.space('sm');

      > .#{$prefix}-card__title {
        min-width: 0;
      }
    }

    // As high as the first line of the title, and centred on it
    &__icon {
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      height: calc(#{tokens.font-size('lg')} * #{tokens.line-height('tight')});
    }

    &__body {
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
      line-height: tokens.line-height('normal');

      p {
        margin: 0;
      }
    }

    &__footer {
      margin-top: auto;
      padding-top: tokens.space('md');
    }

    &__arrow {
      position: absolute;
      bottom: tokens.space('lg');
      right: tokens.space('lg');
    }

    // Variants
    &--bordered {
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-light');
    }

    &--flat {
      background: transparent;
      border: none;
    }

    // Window: title bar, solid border, hard offset shadow — tokens only, so a
    // theme restyles it without CSS overrides.
    &--window {
      @include tokens.window-frame;
    }

    // A window holds forms and content, so its body is normal body text, not
    // the small muted description the other variants use.
    &--window &__body {
      font-size: tokens.font-size('base');
      color: tokens.color('text');
    }

    &__titlebar {
      @include tokens.window-titlebar;

      .#{$prefix}-card__title {
        @include tokens.window-title;
      }
    }

    &__title-group {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      column-gap: tokens.space('sm');
      min-width: 0;
    }

    &__title-note {
      padding-inline: var(--window-title-padding, 0);
      background: var(--window-title-background, transparent);
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
    }

    &__titlebar-actions {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      gap: tokens.space('xs');
    }

    &__close {
      @include tokens.window-close;

      flex-shrink: 0;
      font-size: tokens.font-size('lg');
      color: tokens.color('text');
    }

    &__close--box {
      @include tokens.window-close-box;
    }

    &--title-center > &__titlebar {
      @include tokens.window-titlebar-centered(
        ':is(.#{$prefix}-card__title, .#{$prefix}-card__title-group)'
      );
    }

    // Fill: as high as the container, and the body takes what is left
    &--fill {
      height: 100%;
      min-height: 0;

      > .#{$prefix}-card__titlebar,
      > .#{$prefix}-card__media {
        flex-shrink: 0;
      }

      > .#{$prefix}-card__content {
        flex: 1 1 0;
        gap: 0;
        min-height: 0;
        padding: 0;
      }

      > .#{$prefix}-card__content > .#{$prefix}-card__body {
        // Holds absolute content, such as labels for screen readers: loose, it is
        // placed against the page and makes that scroll too.
        position: relative;
        flex: 1 1 0;
        min-height: 0;
        overflow: auto;
      }

      // Text around the body keeps its distance to the frame
      > .#{$prefix}-card__content > .#{$prefix}-card__subheading,
      > .#{$prefix}-card__content > .#{$prefix}-card__footer {
        padding: tokens.space('sm') tokens.space('md');
      }
    }

    // Navigation card
    &--nav {
      text-decoration: none;
      color: inherit;
      position: relative;
      cursor: pointer;
      transition:
        box-shadow tokens.duration('fast') tokens.ease('ease-out'),
        transform tokens.duration('fast') tokens.ease('ease-out');

      &:hover,
      &:focus-visible {
        box-shadow: tokens.shadow('lg');
        transform: translateY(-2px);
      }

      &:focus-visible {
        outline: 3px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }

      @media (prefers-reduced-motion: reduce) {
        transition: none;

        &:hover {
          transform: none;
        }
      }

      // Only underline the title — explicitly reset everything else
      .#{$prefix}-card__subheading,
      .#{$prefix}-card__body,
      .#{$prefix}-card__footer {
        text-decoration: none;
      }

      .#{$prefix}-card__title {
        text-decoration: underline;
      }
    }

    // Window keeps its hard shadow on hover and focus
    &--window.#{$prefix}-card--nav:hover,
    &--window.#{$prefix}-card--nav:focus-visible {
      box-shadow: tokens.shadow('hard');
    }

    // Horizontal window: the title bar spans the full width above the row
    &--window.#{$prefix}-card--horizontal {
      flex-wrap: wrap;

      > .#{$prefix}-card__titlebar {
        flex-basis: 100%;
      }

      > .#{$prefix}-card__content {
        flex: 1 1 0;
        min-width: 0;
      }

      @media (max-width: 30rem) {
        flex-wrap: nowrap;

        > .#{$prefix}-card__titlebar,
        > .#{$prefix}-card__content {
          flex: 0 0 auto;
        }
      }
    }

    // Horizontal layout
    &--horizontal {
      flex-direction: row;

      .#{$prefix}-card__media {
        width: 40%;
        max-width: 300px;
        aspect-ratio: auto;
        flex-shrink: 0;

        img {
          height: 100%;
        }
      }

      @media (max-width: 30rem) {
        flex-direction: column;

        .#{$prefix}-card__media {
          width: 100%;
          max-width: none;
          aspect-ratio: 16 / 9;
        }
      }
    }
  }
</style>
