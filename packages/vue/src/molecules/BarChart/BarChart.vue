<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { niceTicks } from './scale';
  import type { BarChartProps } from './types';

  const props = withDefaults(defineProps<BarChartProps>(), {
    marked: undefined,
    height: 200,
    axis: true,
    formatValue: undefined,
    locale: 'en',
    emptyText: 'Nothing yet',
    labelHeader: 'Day',
    valueHeader: 'Value',
  });

  /** Most texts under the bars; half of them in a narrow chart. */
  const MAX_TICKS = 10;

  const base = computed(() => `${getClassPrefix()}-bar-chart`);

  const text = (value: number) =>
    props.formatValue?.(value) ?? value.toLocaleString(props.locale);

  const values = computed(() =>
    props.items.map(({ value }) => (value > 0 ? value : 0)),
  );
  const max = computed(() => values.value.reduce((a, b) => Math.max(a, b), 0));
  const lines = computed(() =>
    niceTicks(max.value, values.value.every(Number.isInteger)),
  );
  const top = computed(() =>
    props.axis ? lines.value[lines.value.length - 1]! : max.value,
  );
  const percent = (value: number) =>
    top.value ? (value / top.value) * 100 : 0;

  const bars = computed(() =>
    props.items.map((item, i) => ({
      label: item.label,
      value: text(item.value),
      zero: values.value[i] === 0,
      height: percent(values.value[i]!),
    })),
  );

  /** Middle of a bar, in percent of the width. */
  const middle = (i: number) => ((i + 0.5) / props.items.length) * 100;

  /** Of these bars, counted from the last, those at least `gap` bars apart. */
  function apart<T extends { i: number }>(all: T[], gap: number): T[] {
    return all.reduceRight<T[]>(
      (kept, tick) =>
        kept.length && kept[0]!.i - tick.i < gap ? kept : [tick, ...kept],
      [],
    );
  }

  // There is only room for some of many texts, also when not every bar has one.
  // With a few, the consumer has chosen.
  const ticks = computed(() => {
    const last = props.items.length - 1;
    const given = props.items.flatMap(({ tick }, i) =>
      tick === undefined ? [] : [{ i, text: tick }],
    );
    const all = given.length
      ? given
      : [...new Set([0, last])].flatMap(i =>
          props.items[i] ? [{ i, text: props.items[i]!.label }] : [],
        );
    if (all.length <= MAX_TICKS / 2)
      return all.map(tick => ({ ...tick, wide: false }));
    const gap = Math.ceil(props.items.length / MAX_TICKS);
    const shown = apart(all, gap);
    const narrow = new Set(apart(shown, 2 * gap));
    // `wide`: hidden in a narrow chart.
    return shown.map(tick => ({ ...tick, wide: !narrow.has(tick) }));
  });

  // ── The bar that shows its value ─────────────────────────────────────────

  const hovered = ref<number>();
  const focused = ref(false);
  const cursor = ref<number>();

  /** Where the arrow keys are; the bars may have become fewer. */
  const current = computed(() =>
    Math.min(
      cursor.value ?? props.marked ?? Infinity,
      Math.max(0, props.items.length - 1),
    ),
  );
  const active = computed(() => {
    const i = hovered.value ?? (focused.value ? current.value : undefined);
    return i !== undefined && bars.value[i] ? { i, ...bars.value[i]! } : null;
  });

  function onKeydown(e: KeyboardEvent) {
    const last = props.items.length - 1;
    const to: Record<string, number> = {
      ArrowLeft: current.value - 1,
      ArrowDown: current.value - 1,
      ArrowRight: current.value + 1,
      ArrowUp: current.value + 1,
      Home: 0,
      End: last,
    };
    if (e.key === 'Escape' && active.value) {
      // Closes the value only, not a modal around the chart.
      e.stopPropagation();
      hovered.value = undefined;
      focused.value = false;
    } else if (e.key in to && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      hovered.value = undefined;
      focused.value = true;
      cursor.value = Math.min(last, Math.max(0, to[e.key]!));
    }
  }

  function onPick(i: number) {
    cursor.value = i;
    focused.value = true;
  }
</script>

<template>
  <div
    :class="[base, { [`${base}--axis`]: axis }]"
    :style="{ '--gt-bar-chart-height': `${height}px` }"
  >
    <div :class="`${base}__body`">
      <div v-if="axis && max" :class="`${base}__lines`" aria-hidden="true">
        <span v-for="line in lines" :key="line" :class="`${base}__line`" />
      </div>
      <!-- A read-only slider: one stop for the keyboard, and each bar is read
           out as the arrow keys reach it. -->
      <div
        v-if="items.length"
        :class="`${base}__plot`"
        role="slider"
        tabindex="0"
        aria-readonly="true"
        :aria-label="label"
        aria-valuemin="1"
        :aria-valuemax="items.length"
        :aria-valuenow="current + 1"
        :aria-valuetext="`${bars[current]!.label}: ${bars[current]!.value}`"
        @focus="focused = true"
        @blur="focused = false"
        @keydown="onKeydown"
        @pointerleave="hovered = undefined"
      >
        <span
          v-for="(bar, i) in bars"
          :key="i"
          :class="`${base}__slot`"
          @pointerenter="hovered = i"
          @click="onPick(i)"
        >
          <span
            :class="[
              `${base}__bar`,
              {
                [`${base}__bar--zero`]: bar.zero,
                [`${base}__bar--marked`]: i === marked,
                [`${base}__bar--active`]: i === active?.i,
              },
            ]"
            :style="{ height: `${bar.height}%` }"
          />
        </span>
        <span
          v-if="active"
          :class="`${base}__tooltip`"
          :style="{
            '--gt-bar-chart-x': `${middle(active.i)}%`,
            '--gt-bar-chart-y': `${active.height}%`,
          }"
          aria-hidden="true"
        >
          <strong>{{ active.value }}</strong> {{ active.label }}
        </span>
      </div>
      <p v-if="!max" :class="`${base}__empty`">{{ emptyText }}</p>
    </div>

    <div v-if="axis && max" :class="`${base}__values`" aria-hidden="true">
      <span v-for="line in lines" :key="line">{{ text(line) }}</span>
    </div>

    <div v-if="ticks.length" :class="`${base}__ticks`" aria-hidden="true">
      <span
        v-for="tick in ticks"
        :key="tick.i"
        :class="[
          `${base}__tick`,
          {
            [`${base}__tick--wide`]: tick.wide,
            [`${base}__tick--marked`]: tick.i === marked,
          },
        ]"
        :style="{ '--gt-bar-chart-x': `${middle(tick.i)}%` }"
        >{{ tick.text }}</span
      >
    </div>

    <!-- In a box: a table does not get lower than its rows. -->
    <div v-if="items.length" class="sr-only">
      <table>
        <caption>
          {{
            label
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col">{{ labelHeader }}</th>
            <th scope="col">{{ valueHeader }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(bar, i) in bars" :key="i">
            <th scope="row">{{ bar.label }}</th>
            <td>{{ bar.value }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-bar-chart {
    position: relative; // holds the hidden table
    container: gt-bar-chart / inline-size;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-width: 0;
    color: tokens.color('text');
    font-family: tokens.font-family('base');
    font-size: tokens.font-size('xs');
    font-variant-numeric: tabular-nums;

    &--axis {
      grid-template-columns: minmax(0, 1fr) auto;
      column-gap: tokens.space('sm');
      // Half of the uppermost value stands above its line.
      padding-top: 0.5em;
    }

    &__body {
      position: relative;
      height: var(--gt-bar-chart-height, 200px);
    }

    &__lines {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column-reverse;
      justify-content: space-between;
    }

    &__line {
      height: 0;
      box-shadow: 0 0 0 0.5px tokens.color('border-light');
    }

    // As the lines: no height of their own, so each is in the middle of one.
    &__values {
      display: flex;
      flex-direction: column-reverse;
      justify-content: space-between;
      color: tokens.color('text-secondary');
      line-height: 0;
      white-space: nowrap;

      > span {
        height: 0;
      }
    }

    &__plot {
      position: relative;
      display: flex;
      height: 100%;
      border-bottom: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('xs');

      &:focus-visible {
        @include tokens.focus;
      }
    }

    // As high as the chart, so a low bar is easy to point at.
    &__slot {
      display: flex;
      flex: 1 1 0;
      align-items: flex-end;
      justify-content: center;
      min-width: 0;
    }

    // Both colours are tokens with a fallback, so a theme can set them.
    &__bar {
      width: 75%;
      max-width: 1.5rem;
      min-height: 4px;
      border-radius: 2px 2px 0 0;
      background: var(--gt-bar-chart-bar, #{tokens.color('border-medium')});

      &--marked {
        background: var(--gt-bar-chart-marked, #{tokens.color('primary')});
      }

      // A day with nothing: seen, and lower than the lowest bar.
      &--zero {
        min-height: 1px;
        border-radius: 0;
      }

      &--active {
        background: tokens.color('text');
      }
    }

    // Moved back by as much of its own width as it is out, so it never leaves
    // the chart. Over a high bar it stays inside too.
    &__tooltip {
      position: absolute;
      z-index: 1;
      bottom: min(calc(var(--gt-bar-chart-y, 0%) + 6px), calc(100% - 1.75rem));
      left: var(--gt-bar-chart-x, 0%);
      translate: calc(-1 * var(--gt-bar-chart-x, 0%)) 0;
      max-width: 100%;
      overflow: hidden;
      padding: tokens.space('xs') tokens.space('sm');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('sm');
      background: tokens.color('surface');
      color: tokens.color('text');
      line-height: tokens.line-height('tight');
      text-overflow: ellipsis;
      white-space: nowrap;
      pointer-events: none;
    }

    &__empty {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      margin: 0;
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('sm');
      text-align: center;
      pointer-events: none;
    }

    &__ticks {
      position: relative;
      grid-column: 1;
      height: 1.5em;
      margin-top: tokens.space('xs');
      color: tokens.color('text-secondary');
      line-height: 1.5;
    }

    &__tick {
      position: absolute;
      left: var(--gt-bar-chart-x, 0%);
      translate: -50% 0;
      white-space: nowrap;

      &:first-child {
        translate: calc(-1 * var(--gt-bar-chart-x, 0%)) 0;
      }

      &:last-child {
        translate: calc(-1 * var(--gt-bar-chart-x, 0%)) 0;
      }

      &--marked {
        color: tokens.color('text');
        font-weight: tokens.font-weight('bold');
      }
    }

    @container gt-bar-chart (max-width: 30rem) {
      &__tick--wide {
        display: none;
      }
    }

    // Windows' contrast themes take backgrounds away.
    @media (forced-colors: active) {
      &__bar {
        forced-color-adjust: none;
        background: CanvasText;

        &--marked,
        &--active {
          background: Highlight;
        }
      }
    }
  }
</style>
