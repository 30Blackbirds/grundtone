<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { StepperProps, StepperStep } from './types';

  const props = withDefaults(defineProps<StepperProps>(), {
    activeStep: 0,
    allClickable: false,
    simple: false,
    simpleLabel: 'Step {current} of {total}',
    expanded: false,
    beside: false,
    headingLevel: 3,
    doneLabel: 'Done',
    notDoneLabel: 'Not done',
  });

  const emit = defineEmits<{
    'update:activeStep': [index: number];
  }>();

  defineSlots<{
    /** With `expanded`: the content of a step, below its label or `beside` it */
    step?: (scope: { step: StepperStep; index: number }) => unknown;
    /** With `expanded`: under the label, in place of the text in `step.info` */
    info?: (scope: { step: StepperStep; index: number }) => unknown;
    /**
     * With `expanded`: in place of the dot, at most 24 px. Hidden from screen
     * readers, which get `doneLabel` or `notDoneLabel`
     */
    mark?: (scope: { step: StepperStep; index: number }) => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-stepper`);

  const simpleText = computed(() =>
    props.simpleLabel
      .replace('{current}', String(props.activeStep + 1))
      .replace('{total}', String(props.steps.length)),
  );

  function isCompleted(index: number): boolean {
    return index < props.activeStep;
  }

  function isClickable(index: number): boolean {
    if (props.allClickable) return true;
    return isCompleted(index);
  }

  function handleClick(index: number) {
    if (!isClickable(index) && index !== props.activeStep) return;
    emit('update:activeStep', index);
  }
</script>

<template>
  <!-- Simple variant -->
  <p v-if="simple" :class="[base, `${base}--simple`]">
    {{ simpleText }}
  </p>

  <!-- All steps open -->
  <ol
    v-else-if="expanded"
    :class="[base, `${base}--expanded`, { [`${base}--beside`]: beside }]"
    role="list"
  >
    <li
      v-for="(step, i) in steps"
      :key="i"
      :class="[
        `${base}__step`,
        {
          [`${base}__step--completed`]: step.done && !step.error,
          [`${base}__step--error`]: step.error,
        },
      ]"
    >
      <span :class="$slots.mark ? `${base}__mark` : `${base}__dot`">
        <span class="sr-only">{{ step.done ? doneLabel : notDoneLabel }}</span>
        <span v-if="$slots.mark" aria-hidden="true">
          <slot name="mark" :step="step" :index="i" />
        </span>
      </span>
      <component :is="`h${headingLevel}`" :class="`${base}__label`">
        {{ step.label }}
      </component>
      <div v-if="$slots.info || step.info" :class="`${base}__info`">
        <slot name="info" :step="step" :index="i">{{ step.info }}</slot>
      </div>
      <div v-if="$slots.step" :class="`${base}__body`">
        <slot name="step" :step="step" :index="i" />
      </div>
    </li>
  </ol>

  <!-- Full stepper -->
  <ol v-else :class="base" role="list">
    <li
      v-for="(step, i) in steps"
      :key="i"
      :class="[
        `${base}__step`,
        {
          [`${base}__step--active`]: i === activeStep,
          [`${base}__step--completed`]: isCompleted(i) && !step.error,
          [`${base}__step--error`]: step.error,
          [`${base}__step--clickable`]: isClickable(i),
          [`${base}__step--disabled`]: !isClickable(i) && i !== activeStep,
        },
      ]"
      :aria-current="i === activeStep ? 'step' : undefined"
      @click="handleClick(i)"
    >
      <span :class="`${base}__dot`" />
      <span :class="`${base}__label`">{{ step.label }}</span>
      <span v-if="step.info" :class="`${base}__info`">{{ step.info }}</span>
    </li>
  </ol>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-stepper {
    display: flex;
    align-items: flex-start;
    list-style: none !important;
    padding: 0 !important;
    padding-left: 0 !important;
    margin: 0;

    &__step {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      text-align: center;
      list-style: none;
      padding: 0;
      margin-top: 0 !important; // override global li + li margin

      &::before,
      &::marker {
        content: none;
      }
    }

    // Connecting line — from prev dot edge to this dot edge
    &__step + &__step::after {
      content: '';
      position: absolute;
      top: calc(0.75rem - 1px);
      left: calc(-50% + 0.75rem); // start at prev dot's right edge
      right: calc(50% + 0.75rem); // end at this dot's left edge
      height: 2px;
      background: tokens.color('border-medium');
      z-index: 0;
    }

    &__step--completed + &__step::after {
      background: tokens.color('primary');
    }

    // Dot
    &__dot {
      position: relative;
      z-index: 1;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: tokens.radius('full');
      border: 2px solid tokens.color('border-medium');
      background: tokens.color('background');
      display: flex;
      align-items: center;
      justify-content: center;
      transition:
        border-color tokens.duration('fast') tokens.ease('ease'),
        background-color tokens.duration('fast') tokens.ease('ease');
      flex-shrink: 0;
    }

    // Active
    &__step--active &__dot {
      border-color: tokens.color('primary');

      &::after {
        content: '';
        width: 0.5rem;
        height: 0.5rem;
        border-radius: tokens.radius('full');
        background: tokens.color('primary');
      }
    }

    // Completed
    &__step--completed &__dot {
      border-color: tokens.color('primary');
      background: tokens.color('primary');

      &::after {
        content: '';
        width: 0.5rem;
        height: 0.3rem;
        border-left: 2px solid tokens.color('background');
        border-bottom: 2px solid tokens.color('background');
        transform: rotate(-45deg) translateY(-0.0625rem);
      }
    }

    // Error — must reset completed checkmark styles
    &__step--error &__dot {
      border-color: tokens.color('error');
      background: tokens.color('error');

      &::after {
        content: '×';
        color: tokens.color('background');
        font-size: tokens.font-size('xs');
        font-weight: tokens.font-weight('bold');
        line-height: 1;
        // Reset any checkmark styles
        width: auto;
        height: auto;
        border: none;
        border-radius: 0;
        transform: none;
      }
    }

    // Clickable
    &__step--clickable {
      cursor: pointer;

      &:hover .#{$prefix}-stepper__dot {
        border-color: tokens.color('primary');
      }
    }

    &__step--disabled {
      pointer-events: none;
      opacity: 0.5;
    }

    // Label
    &__label {
      margin-top: tokens.space('xs');
      font-size: tokens.font-size('xs');
      font-weight: tokens.font-weight('medium');
      color: tokens.color('text-secondary');
      line-height: tokens.line-height('normal');
    }

    &__step--active &__label {
      color: tokens.color('text');
      font-weight: tokens.font-weight('semibold');
    }

    &__step--error &__label {
      color: tokens.color('error');
    }

    // Info
    &__info {
      font-size: tokens.font-size('xs');
      color: tokens.color('text-secondary');
      margin-top: tokens.space('xs');
    }

    // All steps open under each other
    &--expanded {
      flex-direction: column;
      align-items: stretch;

      > .#{$prefix}-stepper__step {
        flex: none;
        display: grid;
        grid-template-columns: 1.5rem minmax(0, 1fr);
        align-items: start;
        column-gap: tokens.space('md');
        padding-bottom: tokens.space('xl');
        text-align: start;

        &:last-child {
          padding-bottom: 0;
        }

        // The line from this dot to the next
        &::after {
          content: '';
          position: absolute;
          top: 1.5rem;
          right: auto;
          bottom: 0;
          left: calc(0.75rem - 1px);
          width: 2px;
          height: auto;
          background: tokens.color('border-medium');
        }

        &:last-child::after {
          content: none;
        }

        > .#{$prefix}-stepper__label {
          margin: 0;
          font-size: tokens.font-size('base');
          font-weight: tokens.font-weight('semibold');
          line-height: 1.5rem;
          color: tokens.color('text');
        }

        > .#{$prefix}-stepper__info {
          grid-column: 2;
          font-size: tokens.font-size('sm');
        }

        > .#{$prefix}-stepper__body {
          grid-column: 2;
          min-width: 0;
          margin-top: tokens.space('sm');
        }
      }

      > .#{$prefix}-stepper__step--error > .#{$prefix}-stepper__label {
        color: tokens.color('error');
      }
    }

    // A mark of the consumer's own, in the middle of where the dot is
    &__mark {
      display: grid;
      place-items: center;
      width: 1.5rem;
      height: 1.5rem;

      > [aria-hidden] {
        display: grid;
      }
    }

    // The content to the right of the label, when there is room
    &--beside {
      container: gt-stepper / inline-size;
    }

    @container gt-stepper (min-width: 40rem) {
      &--beside > .#{$prefix}-stepper__step {
        grid-template: auto 1fr / 1.5rem minmax(0, 1fr) minmax(0, 1.3fr);

        > .#{$prefix}-stepper__body {
          grid-area: 1 / 3 / span 2;
          margin-top: 0;
        }
      }
    }

    // Simple
    &--simple {
      display: block;
      font-size: tokens.font-size('sm');
      color: tokens.color('text-secondary');
      font-weight: tokens.font-weight('medium');
    }
  }
</style>
