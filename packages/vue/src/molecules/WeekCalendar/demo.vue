<script setup lang="ts">
  import { ref } from 'vue';
  import GTWeekCalendar from './WeekCalendar.vue';
  import type {
    WeekCalendarEvent,
    WeekCalendarSlot,
    WeekCalendarView,
  } from './types';
  import { bands, people } from '../../../../../fixtures/rockfaker';

  // Events in the current week, in the browser's time zone.
  const monday = new Date();
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  function at(dayOffset: number, hour: number, minute = 0) {
    const d = new Date(monday);
    d.setDate(d.getDate() + dayOffset);
    d.setHours(hour, minute, 0, 0);
    return d;
  }

  const events: WeekCalendarEvent[] = [
    {
      id: 1,
      start: at(0, 10),
      end: at(0, 18),
      title: bands[0].name,
      subtitle: people[0].fullName,
      tag: 'External',
    },
    {
      id: 2,
      start: at(1, 14),
      end: at(1, 16),
      title: bands[1].name,
      tag: 'Loan',
      state: 'pending',
    },
    {
      id: 3,
      start: at(1, 15),
      end: at(1, 17, 30),
      title: people[1].fullName,
      state: 'held',
    },
    {
      id: 4,
      start: at(3, 19),
      end: at(3, 22),
      title: bands[2].name,
      subtitle: 'Every Thursday',
      tag: 'Rehearsal',
    },
    {
      id: 5,
      start: at(6, 12),
      end: at(6, 18),
      title: people[2].fullName,
      subtitle: 'Every Sunday',
      tag: 'Rehearsal',
    },
  ];

  const date = ref(new Date());
  const view = ref<WeekCalendarView>('week');
  const log = ref('');

  function dayMarker(day: Date) {
    const end = new Date(day);
    end.setDate(end.getDate() + 1);
    return events.some(e => e.start < end && e.end > day) ? undefined : 'Free';
  }

  function onSelect({ start }: WeekCalendarSlot) {
    log.value = `Picked ${start.toLocaleString('en-GB')}`;
  }

  function onEvent(event: WeekCalendarEvent) {
    log.value = `Opened ${event.title}`;
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Week, day and month</h3>
      <p>
        Click an empty slot or a booking, or move with the arrow keys.
        {{ log }}
      </p>
      <GTWeekCalendar
        v-model:date="date"
        v-model:view="view"
        :events="events"
        :day-marker="dayMarker"
        selectable
        @select-slot="onSelect"
        @event-click="onEvent"
      />
    </section>
  </div>
</template>
