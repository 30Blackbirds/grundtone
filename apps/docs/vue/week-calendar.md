# Week Calendar

A day, week and month calendar for bookings. Events are placed by their time in a chosen time zone,
overlapping events sit side by side, and a booking's state is shown by its look and named in its
accessible name. Empty slots can be picked by mouse or keyboard. In a narrow container the week
view turns sideways: days become rows and the hours run across, scrolling inside the calendar. The day view
keeps its hours downwards and fits the width, so it is the better one to open on a phone.

---

## Demo

<WeekCalendarDemo />

---

## Usage

```vue
<script setup>
  import { ref } from 'vue';

  const date = ref(new Date());
  const view = ref('week');
  const events = [
    {
      id: 1,
      start: new Date('2026-12-14T09:00:00Z'),
      end: new Date('2026-12-14T17:00:00Z'),
      title: 'Rav Havn',
      subtitle: 'Jesper Øland',
      tag: 'External',
    },
    {
      id: 2,
      start: new Date('2026-12-15T13:00:00Z'),
      end: new Date('2026-12-15T15:00:00Z'),
      title: 'Neon Sølv',
      state: 'pending',
    },
  ];
</script>

<template>
  <GTWeekCalendar
    v-model:date="date"
    v-model:view="view"
    :events="events"
    time-zone="Europe/Copenhagen"
    selectable
    @select-slot="({ start, end }) => book(start, end)"
    @event-click="open"
  />
</template>
```

### Danish

Names of days and months come from `Intl` in the given `locale`. Pass the texts in `labels`; each
one you leave out keeps its English default:

```vue
<GTWeekCalendar
  :events="events"
  locale="da"
  :labels="{
    today: 'I dag',
    previous: { day: 'Forrige dag', week: 'Forrige uge', month: 'Forrige måned' },
    next: { day: 'Næste dag', week: 'Næste uge', month: 'Næste måned' },
    views: { day: 'Dag', week: 'Uge', month: 'Måned' },
    viewSwitch: 'Visning',
    grid: 'Kalender',
    hours: 'Tid',
    week: n => `Uge ${n}`,
    states: { confirmed: 'Bekræftet', pending: 'Afventer', held: 'Reserveret' },
    noEvents: 'Ingen bookinger',
    bookings: 'Bookinger pr. dag',
    more: n => `+${n} mere`,
  }"
  :day-marker="day => (isFree(day) ? 'Ledig' : undefined)"
/>
```

The default heading then reads `Uge 51 · 14.–20. dec.`.

### On a phone

Open the day view where there is little room, and leave the switch to the other views:

```vue
<script setup>
  import { onMounted, ref } from 'vue';

  const view = ref('week');
  // After mount, so server and client render the same markup.
  onMounted(() => {
    if (matchMedia('(max-width: 40rem)').matches) view.value = 'day';
  });
</script>

<template>
  <GTWeekCalendar v-model:view="view" :events="events" />
</template>
```

### Custom event content

```vue
<GTWeekCalendar :events="events">
  <template #event="{ event, time }">
    <strong>{{ time }}</strong> {{ event.title }}
  </template>
</GTWeekCalendar>
```

The slot replaces the content of the event button; the button and its accessible name stay. The name
must hold the text you show, in the same order, so people can say what they see (WCAG 2.5.3). If you
show something other than time, title, subtitle and tag, build the name with `eventLabel`:

```vue
<GTWeekCalendar
  :events="events"
  :event-label="(event, time) => `${event.title} ${time}, ${event.state ?? 'confirmed'}`"
>
  <template #event="{ event, time }">{{ event.title }} {{ time }}</template>
</GTWeekCalendar>
```

### A colour per event

A calendar that collects events from several places can give each place its colour. `color` is any CSS
colour, and takes the place of the state's bar colour in all three views. The dashed outline and the
stripes stay, so the state still shows.

```vue
<GTWeekCalendar
  :events="[
    { id: 1, start, end, title: 'Rehearsal', tag: 'Room A', color: 'var(--color-success)' },
    { id: 2, start, end, title: 'Concert', tag: 'Room B', color: '#b45309' },
  ]"
/>
```

Colour is never the only sign: not everyone can tell the colours apart, and a screen reader does not say
them. Name the place in `tag` or `title` too. The month view and the narrow week view do not show the tag, so
use the title there.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `events` | `WeekCalendarEvent[]` | `[]` | `{ id, start, end, title?, subtitle?, tag?, state?, color?, disabled? }` |
| `date` | `Date` | today | Date in view (`v-model:date`) |
| `view` | `'day' \| 'week' \| 'month'` | `'week'` | Period shown (`v-model:view`) |
| `views` | `WeekCalendarView[]` | all three | Views in the switch; fewer than two hides it |
| `startHour` | `number` | `8` | First hour shown |
| `endHour` | `number` | `22` | Hour the grid ends at (exclusive) |
| `slotMinutes` | `number` | `60` | Slot length |
| `locale` | `string` | `'en'` | Locale for names and dates |
| `weekStartsOn` | `number` | `1` | `0` Sunday, `1` Monday … |
| `timeZone` | `string` | the browser's | IANA zone events are placed in |
| `now` | `Date` | the clock | Today mark and current-time line |
| `dayMarker` | `(day: Date) => string \| undefined` | — | Short text in a day's column, e.g. "Free" |
| `selectable` | `boolean` | `false` | Slots emit `select-slot` |
| `labels` | `WeekCalendarLabelsInput` | English | Every visible and accessible text |
| `heading` | `(context) => string` | week number and range | Toolbar heading |
| `eventLabel` | `(event, time) => string` | time, title, subtitle, tag, state | Accessible name of an event; `time` is the text shown, e.g. `10–18` |
| `tagShape` | `'pill' \| 'square'` | `'pill'` | Shape of an event's tag chip, as [`GTTag`](/vue/tag)'s `shape` |

`state` is `'confirmed'` (solid bar, the default), `'pending'` (dashed outline) or `'held'` (muted
and striped). Times use a 24-hour clock: `10–18` on the hour, `10:30–12` otherwise.

Without `now`, the today mark and the current-time line appear after mount, so server and client
render the same markup. Pass `timeZone` when rendering on a server, or the server's zone is used
until the client takes over.

## Themable tokens

Events are neutral by default: a surface fill, a coloured bar on the inline-start edge and muted
subtitle text. Each state reads its colours from custom properties, so a theme recolours events by
setting them on `:root` or any ancestor of the calendar, without selector overrides. The dashed
outline and the stripes stay, so states remain distinguishable without colour.

| Custom property | Default | Used for |
| --- | --- | --- |
| `--gt-week-calendar-confirmed-background` | `--color-surface-alt` | Fill of a confirmed event |
| `--gt-week-calendar-confirmed-bar` | `--color-primary` | Inline-start bar of a confirmed event |
| `--gt-week-calendar-confirmed-text` | `--color-text` | Text of a confirmed event |
| `--gt-week-calendar-pending-background` | `--color-surface` | Fill of a pending event |
| `--gt-week-calendar-pending-bar` | `--color-primary` | Dashed outline and bar of a pending event |
| `--gt-week-calendar-pending-text` | `--color-text` | Text of a pending event |
| `--gt-week-calendar-held-background` | `--color-surface-alt` | Stripes of a held event |
| `--gt-week-calendar-held-bar` | `--color-border-strong` | Inline-start bar of a held event |
| `--gt-week-calendar-held-text` | `--color-text-secondary` | Text of a held event |
| `--gt-week-calendar-subtitle` | `--color-text-secondary` | Subtitle of every event |

```css
:root {
  --gt-week-calendar-confirmed-bar: var(--color-success);
  --gt-week-calendar-held-text: var(--color-text);
}
```

The same tokens colour the chips in the month view. An event's own `color` wins over the bar token.

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:date` | `Date` | New date in view, 00:00 in `timeZone` |
| `update:view` | `WeekCalendarView` | View chosen in the switch, or `'day'` after opening a day in the month view |
| `navigate` | `{ action, date, view }` | Previous, next or today was pressed |
| `event-click` | `WeekCalendarEvent` | An event was clicked or activated (not when `disabled`) |
| `select-slot` | `{ start, end }` | A slot was clicked or activated with Enter or Space |

## Slots

| Slot | Props | Description |
| --- | --- | --- |
| `event` | `{ event, time }` | Content of an event |
| `heading` | heading context and `text` | Toolbar heading |

## Accessibility

- The day and week views are an ARIA grid: days are column headers, hours row headers and each slot
  a cell. One cell is in the tab order; the arrow keys move between days and slots, Home and End go
  to the first and last day, Ctrl+Home and Ctrl+End to the first and last slot. In the narrow,
  sideways week view Left and Right move through time and Up and Down between days, as they look.
- The column with the hours has a hidden header, "Time"; `labels.hours` changes it.
- A cell is named by its content: day and hour, then the day marker and the events that start in it.
- Events are buttons in the cell they start in. Their name holds the visible text and the state. A hidden list repeats
  each day's bookings, or its day marker, so a screen reader can read a day straight through.
- The heading is a polite live region, so moving to another week is announced.
- The current-time line is hidden from assistive technology.
- The view switch is a group of toggle buttons with `aria-pressed`, styled like the segment variant
  of [`GTTabs`](/vue/tabs).
- The month view is a grid of days; Enter or a click on a day opens it in the day view.
