# Countdown

Counts down to zero and shows the time left as `m:ss` (`h:mm:ss` from an hour). Use it for
"try again in 0:42" after too many attempts, or for a code that expires.

---

## Demo

<CountdownDemo />

---

## Usage

```vue
<template>
  <GTCountdown :seconds="60" @done="canRetry = true">
    <template #default="{ time }">Try again in {{ time }}</template>
    <template #done>You can try again now</template>
  </GTCountdown>
</template>
```

Count to a fixed time with `until`:

```vue
<GTCountdown :until="lockedUntil" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `seconds` | `number` | `0` | Seconds to count down from (ignored when `until` is set) |
| `until` | `Date \| string \| number` | — | Point in time to count to |
| `paused` | `boolean` | `false` | Stop the clock; resumes where it stopped |
| `announceInterval` | `number` | `60` | Announce every this many seconds (0 = off) |
| `announceAt` | `number[]` | `[30, 10]` | Extra seconds-left points to announce |

Changing `seconds` or `until` restarts the clock.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `done` | — | Reached zero (once per run) |
| `tick` | `number` | Seconds left, on each change |

## Slots

| Slot | Props | Description |
| --- | --- | --- |
| `default` | `{ time, remaining }` | Wording around the time |
| `done` | `{ time, remaining }` | Shown at zero |

## Accessibility

- The visible time has `role="timer"`, which is not live: it is not read every second.
- A separate polite live region is updated at the start, at every `announceInterval`, at the
  `announceAt` points and at zero, using the same slot wording. It is cleared again after a few
  seconds, so a reader browsing the page does not find a stale time.
- While the page is hidden the clock does not tick; when it becomes visible again it catches up
  and announces the time left.

## SSR

No timer runs on the server. The first render shows the start time; the clock starts when the
component is mounted, and all timers are cleared on unmount.
