<script setup lang="ts">
  import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { formatCountdown } from './format';
  import type { CountdownProps, CountdownSlotProps } from './types';

  const props = withDefaults(defineProps<CountdownProps>(), {
    seconds: 0,
    until: undefined,
    paused: false,
    announceInterval: 60,
    announceAt: () => [30, 10],
  });

  const emit = defineEmits<{
    done: [];
    tick: [remaining: number];
  }>();

  defineSlots<{
    default?: (props: CountdownSlotProps) => unknown;
    done?: (props: CountdownSlotProps) => unknown;
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-countdown`);

  /** How long an announcement stays in the live region before it is cleared. */
  const ANNOUNCE_HOLD_MS = 7000;

  function untilMs(): number | null {
    if (props.until === undefined) return null;
    const t = new Date(props.until).getTime();
    return Number.isNaN(t) ? 0 : t;
  }

  function initialRemaining(): number {
    const target = untilMs();
    if (target !== null) {
      return Math.max(0, Math.ceil((target - Date.now()) / 1000));
    }
    return Math.max(0, Math.floor(props.seconds));
  }

  // Server and first client render agree for `seconds`. For `until` they can
  // differ by a second at most; no timer runs until the component is mounted.
  const remaining = ref(initialRemaining());
  /** Seconds value currently in the live region; null = region is empty. */
  const announced = ref<number | null>(null);

  const time = computed(() => formatCountdown(remaining.value));
  const announcedTime = computed(() =>
    announced.value === null ? '' : formatCountdown(announced.value),
  );

  let endAt = 0;
  let interval: ReturnType<typeof setInterval> | undefined;
  let announceTimer: ReturnType<typeof setTimeout> | undefined;
  let doneEmitted = false;
  let isMounted = false;

  function isHidden() {
    return (
      typeof document !== 'undefined' && document.visibilityState === 'hidden'
    );
  }

  /** Delay for the first announcement, so the live region exists first. */
  const START_DELAY_MS = 150;

  function announce(value: number, delay = 0) {
    clearTimeout(announceTimer);
    const show = () => {
      announced.value = value;
      // Clear it again so a reader browsing the page later does not find a
      // stale time next to the live one.
      announceTimer = setTimeout(() => {
        announced.value = null;
      }, ANNOUNCE_HOLD_MS);
    };
    if (delay > 0) announceTimer = setTimeout(show, delay);
    else show();
  }

  function shouldAnnounce(value: number) {
    if (value <= 0) return false;
    if (props.announceInterval > 0 && value % props.announceInterval === 0)
      return true;
    return props.announceAt.includes(value);
  }

  function stop() {
    if (interval !== undefined) {
      clearInterval(interval);
      interval = undefined;
    }
  }

  function finish() {
    stop();
    if (doneEmitted) return;
    doneEmitted = true;
    announce(0);
    emit('done');
  }

  function update() {
    const next = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    if (next !== remaining.value) {
      remaining.value = next;
      emit('tick', next);
      if (shouldAnnounce(next)) announce(next);
    }
    if (next === 0) finish();
  }

  function run() {
    stop();
    if (!isMounted || props.paused || doneEmitted || isHidden()) return;
    update();
    if (!doneEmitted) interval = setInterval(update, 250);
  }

  function computeEnd() {
    endAt = untilMs() ?? Date.now() + remaining.value * 1000;
  }

  function reset() {
    stop();
    doneEmitted = false;
    remaining.value = initialRemaining();
    computeEnd();
    if (remaining.value === 0) {
      if (!props.paused) finish();
      return;
    }
    announce(remaining.value, START_DELAY_MS);
    run();
  }

  function onVisibility() {
    if (isHidden()) {
      stop();
      return;
    }
    if (props.paused || doneEmitted) return;
    run();
    // Time passed while hidden: say where the clock is now.
    if (!doneEmitted) announce(remaining.value);
  }

  watch(
    () => props.paused,
    paused => {
      if (paused) {
        stop();
        return;
      }
      // Resume from where it stopped, unless counting to a fixed time.
      if (props.until === undefined)
        endAt = Date.now() + remaining.value * 1000;
      if (remaining.value === 0) finish();
      else run();
    },
  );

  watch(
    () => [props.seconds, props.until],
    () => {
      if (isMounted) reset();
    },
  );

  onMounted(() => {
    isMounted = true;
    document.addEventListener('visibilitychange', onVisibility);
    reset();
  });

  onBeforeUnmount(() => {
    isMounted = false;
    stop();
    clearTimeout(announceTimer);
    document.removeEventListener('visibilitychange', onVisibility);
  });
</script>

<template>
  <span :class="[base, { [`${base}--done`]: remaining === 0 }]">
    <span :class="`${base}__display`" role="timer">
      <slot
        v-if="remaining === 0 && $slots.done"
        name="done"
        :time="time"
        :remaining="0"
      />
      <slot v-else :time="time" :remaining="remaining">{{ time }}</slot>
    </span>
    <span class="sr-only" aria-live="polite" aria-atomic="true">
      <template v-if="announced !== null">
        <slot
          v-if="announced === 0 && $slots.done"
          name="done"
          :time="announcedTime"
          :remaining="0"
        />
        <slot v-else :time="announcedTime" :remaining="announced">{{
          announcedTime
        }}</slot>
      </template>
    </span>
  </span>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-countdown {
    position: relative; // holds the hidden label
    font-variant-numeric: tabular-nums;
  }
</style>
