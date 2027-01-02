<script setup lang="ts" generic="T extends string | string[] = string">
  import { computed, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTIcon } from '../../atoms/Icon';
  import { GTTooltip } from '../../atoms/Tooltip';
  import { useControlFocus } from '../../composables/useControlFocus';
  import type { ToggleGroupOption, ToggleGroupProps } from './types';

  const props = withDefaults(defineProps<ToggleGroupProps<T>>(), {
    modelValue: undefined,
    multiple: false,
    ariaLabel: undefined,
    size: 'md',
    iconOnly: false,
    block: false,
    disabled: false,
    name: undefined,
  });

  const emit = defineEmits<{
    'update:modelValue': [value: T];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
  }>();

  // The fieldset has a tabindex because Safari does not focus an option on
  // click: focus stays on the group instead of leaving it.
  const { onFocusin, onFocusout } = useControlFocus(emit);

  const base = computed(() => `${getClassPrefix()}-toggle-group`);
  const autoName = `toggle-${useId()}`;
  // Radio buttons belong together by their name; checkboxes need none.
  const inputName = computed(
    () => props.name ?? (props.multiple ? undefined : autoName),
  );

  // iOS drops the tap when hovering shows something within 400 ms.
  const TOOLTIP_DELAY = 500;

  const hidesLabel = (option: ToggleGroupOption) =>
    props.iconOnly && !!option.icon;

  const chosen = computed(() => [props.modelValue ?? []].flat() as string[]);

  function onChange(value: string, event: Event) {
    const { checked } = event.target as HTMLInputElement;
    // In the order of the options, whatever order they were chosen in.
    const values = props.options
      .map(option => option.value)
      .filter(v => (v === value ? checked : chosen.value.includes(v)));
    emit('update:modelValue', (props.multiple ? values : value) as T);
  }
</script>

<template>
  <fieldset
    :class="[base, `${base}--${size}`, { [`${base}--block`]: block }]"
    :role="multiple ? 'group' : 'radiogroup'"
    :aria-label="ariaLabel"
    :disabled="disabled"
    tabindex="-1"
    @focusin="onFocusin"
    @focusout="onFocusout"
  >
    <component
      :is="hidesLabel(option) ? GTTooltip : 'span'"
      v-for="option in options"
      :key="option.value"
      v-bind="
        hidesLabel(option)
          ? {
              content: option.label,
              delay: TOOLTIP_DELAY,
              trigger: 'hover',
              decorative: true,
            }
          : { class: `${base}__item` }
      "
    >
      <label :class="`${base}__option`">
        <input
          :class="`${base}__input`"
          :type="multiple ? 'checkbox' : 'radio'"
          :name="inputName"
          :value="option.value"
          :checked="chosen.includes(option.value)"
          :disabled="disabled || option.disabled"
          @change="onChange(option.value, $event)"
        />
        <GTIcon v-if="option.icon" :name="option.icon" size="sm" />
        <span :class="{ 'sr-only': hidesLabel(option) }">{{
          option.label
        }}</span>
      </label>
    </component>
  </fieldset>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-toggle-group {
    --gt-toggle-group-space: #{tokens.space('sm')};

    display: inline-flex;
    flex-wrap: wrap;
    gap: 2px;
    box-sizing: border-box;
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    margin: 0;
    padding: 2px;
    border: 1px solid tokens.color('border-medium');
    border-radius: tokens.radius('md');

    // Only holds focus after a click in Safari, not a stop for Tab.
    &:focus {
      outline: none;
    }

    &--block {
      display: flex;
      width: auto;
    }

    // Each option is as high as a button, less the edge of the group.
    &__option {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: tokens.space('xs');
      box-sizing: border-box;
      // Also with an icon alone, which is lower than a line of text.
      min-height: calc(1lh + 2 * var(--gt-toggle-group-space) - 4px);
      padding: calc(var(--gt-toggle-group-space) - 2px) tokens.space('md');
      border-radius: tokens.radius('sm');
      color: tokens.color('text');
      font-size: tokens.font-size('base');
      font-weight: tokens.font-weight('medium');
      line-height: tokens.line-height('tight');
      white-space: nowrap;
      cursor: pointer;
      transition:
        background-color tokens.duration('fast') tokens.ease('ease-out'),
        color tokens.duration('fast') tokens.ease('ease-out');

      &:hover {
        background: tokens.color('surface-alt');
      }

      &:has(:focus-visible) {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -1px;
      }

      &:has(:disabled) {
        opacity: 0.5;
        cursor: not-allowed;
      }

      &:has(:checked) {
        background: tokens.color('primary');
        color: tokens.color('on-primary');

        // The browser paints over the background here.
        @media (forced-colors: active) {
          forced-color-adjust: none;
          background: Highlight;
          color: HighlightText;
        }
      }

      // A line between the fill and the ring, which can have the same colour.
      &:has(:checked:focus-visible) {
        box-shadow: inset 0 0 0 2px tokens.color('surface');
      }
    }

    &--sm {
      --gt-toggle-group-space: #{tokens.space('xs')};
    }

    &--sm &__option {
      padding-inline: tokens.space('sm');
      font-size: tokens.font-size('sm');
    }

    &--lg {
      --gt-toggle-group-space: #{tokens.space('md')};
    }

    &--lg &__option {
      padding-inline: tokens.space('xl');
      font-size: tokens.font-size('lg');
    }

    // An option, or the tooltip around it.
    &--block > * {
      flex: 1;
    }

    &--block &__option {
      flex: 1;
    }

    &__item {
      display: inline-flex;
    }

    // Invisible, but over the whole option: it is what a click hits.
    &__input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }
  }
</style>
