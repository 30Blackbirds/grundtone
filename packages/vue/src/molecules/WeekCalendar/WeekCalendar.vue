<script setup lang="ts">
  import {
    computed,
    nextTick,
    onBeforeUnmount,
    onMounted,
    ref,
    watch,
  } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTButton } from '../../atoms/Button';
  import { GTIcon } from '../../atoms/Icon';
  import {
    addDays,
    addMonths,
    dayAsDate,
    dayOf,
    daysFrom,
    defaultTimeZone,
    isoWeek,
    monthWeeks,
    packIntervals,
    sameDay,
    startOfWeek,
    zonedInstant,
    zonedParts,
    type CalendarDay,
  } from './time';
  import type {
    WeekCalendarEvent,
    WeekCalendarHeadingContext,
    WeekCalendarLabels,
    WeekCalendarNavigateAction,
    WeekCalendarNavigateDetail,
    WeekCalendarProps,
    WeekCalendarSlot,
    WeekCalendarView,
  } from './types';

  const props = withDefaults(defineProps<WeekCalendarProps>(), {
    events: () => [],
    date: undefined,
    view: 'week',
    views: () => ['day', 'week', 'month'],
    startHour: 8,
    endHour: 22,
    slotMinutes: 60,
    locale: 'en',
    weekStartsOn: 1,
    timeZone: undefined,
    now: undefined,
    dayMarker: undefined,
    selectable: false,
    labels: () => ({}),
    heading: undefined,
    eventLabel: undefined,
    tagShape: 'pill',
  });

  const emit = defineEmits<{
    'update:date': [date: Date];
    'update:view': [view: WeekCalendarView];
    navigate: [detail: WeekCalendarNavigateDetail];
    'event-click': [event: WeekCalendarEvent];
    'select-slot': [slot: WeekCalendarSlot];
  }>();

  defineSlots<{
    event?: (props: { event: WeekCalendarEvent; time: string }) => unknown;
    heading?: (props: WeekCalendarHeadingContext & { text: string }) => unknown;
  }>();

  const DEFAULT_LABELS: WeekCalendarLabels = {
    previous: {
      day: 'Previous day',
      week: 'Previous week',
      month: 'Previous month',
    },
    next: { day: 'Next day', week: 'Next week', month: 'Next month' },
    today: 'Today',
    views: { day: 'Day', week: 'Week', month: 'Month' },
    viewSwitch: 'View',
    grid: 'Calendar',
    hours: 'Time',
    week: week => `Week ${week}`,
    states: { confirmed: 'Confirmed', pending: 'Pending', held: 'Held' },
    noEvents: 'No bookings',
    bookings: 'Bookings by day',
    more: count => `+${count} more`,
  };

  const MONTH_VISIBLE = 3;
  const MINUTE = 60_000;

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-week-calendar`);
  const t = computed<WeekCalendarLabels>(() => {
    const l = props.labels;
    return {
      ...DEFAULT_LABELS,
      ...l,
      previous: { ...DEFAULT_LABELS.previous, ...l.previous },
      next: { ...DEFAULT_LABELS.next, ...l.next },
      views: { ...DEFAULT_LABELS.views, ...l.views },
      states: { ...DEFAULT_LABELS.states, ...l.states },
    };
  });
  const tz = computed(() => props.timeZone ?? defaultTimeZone());

  // ── State: date, view and clock ──────────────────────────────────────────

  const currentView = ref<WeekCalendarView>(props.view);
  watch(
    () => props.view,
    v => (currentView.value = v),
  );
  const currentDate = ref<Date | undefined>(props.date);
  watch(
    () => props.date,
    d => (currentDate.value = d),
  );

  // Without `now` the clock starts after mount, so server and client render
  // the same markup; it then ticks every minute for the now line.
  const clock = ref<Date | null>(props.now ?? null);
  watch(
    () => props.now,
    n => (clock.value = n ?? new Date()),
  );
  let timer: ReturnType<typeof setInterval> | undefined;
  onMounted(() => {
    if (props.now) return;
    clock.value = new Date();
    timer = setInterval(() => {
      if (!props.now) clock.value = new Date();
    }, MINUTE);
  });
  onBeforeUnmount(() => clearInterval(timer));

  const anchor = computed(() =>
    dayOf(currentDate.value ?? clock.value ?? new Date(), tz.value),
  );
  const today = computed(() =>
    clock.value ? dayOf(clock.value, tz.value) : null,
  );
  const isToday = (day: CalendarDay) =>
    today.value !== null && sameDay(day, today.value);

  // ── Formatting ───────────────────────────────────────────────────────────

  function fmt(options: Intl.DateTimeFormatOptions, date: Date) {
    return new Intl.DateTimeFormat(props.locale, {
      timeZone: 'UTC',
      ...options,
    }).format(date);
  }
  const capitalize = (s: string) =>
    s.charAt(0).toLocaleUpperCase(props.locale) + s.slice(1);

  const weekdayShort = (day: CalendarDay) =>
    capitalize(fmt({ weekday: 'short' }, dayAsDate(day)).replace(/\.$/, ''));
  const weekdayLong = (day: CalendarDay) =>
    capitalize(fmt({ weekday: 'long' }, dayAsDate(day)));
  const dateNumber = (day: CalendarDay) =>
    fmt({ day: 'numeric' }, dayAsDate(day));
  const fullDay = (day: CalendarDay) =>
    capitalize(
      fmt({ weekday: 'long', day: 'numeric', month: 'long' }, dayAsDate(day)),
    );

  const pad = (n: number) => String(n).padStart(2, '0');
  const hhmm = (minutes: number) =>
    `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

  function clockTime(date: Date) {
    const { hour, minute } = zonedParts(date, tz.value);
    return minute === 0 ? String(hour) : hhmm(hour * 60 + minute);
  }
  /** "10–18" when on the hour, else "10:30–12". */
  function timeRange(event: WeekCalendarEvent) {
    return `${clockTime(event.start)}–${clockTime(event.end)}`;
  }

  // Holds the visible text in the same order (WCAG 2.5.3), so the time is the
  // one shown on the event.
  function accessibleName(event: WeekCalendarEvent) {
    const time = timeRange(event);
    if (props.eventLabel) return props.eventLabel(event, time);
    return [
      time,
      event.title,
      event.subtitle,
      event.tag,
      t.value.states[event.state ?? 'confirmed'],
    ]
      .filter(Boolean)
      .join(', ');
  }

  const midnight = (day: CalendarDay) => zonedInstant(day, 0, tz.value);

  const eventsOn = (day: CalendarDay) => {
    const from = midnight(day).getTime();
    const to = midnight(addDays(day, 1)).getTime();
    return overlapping(from, to);
  };

  function overlapping(from: number, to: number) {
    return props.events
      .filter(e => e.start.getTime() < to && e.end.getTime() > from)
      .sort((a, b) => a.start.getTime() - b.start.getTime());
  }

  // ── Period and heading ───────────────────────────────────────────────────

  const monthGrid = computed(() =>
    monthWeeks(anchor.value, props.weekStartsOn),
  );

  const period = computed<CalendarDay[]>(() => {
    if (currentView.value === 'day') return [anchor.value];
    if (currentView.value === 'week')
      return daysFrom(startOfWeek(anchor.value, props.weekStartsOn), 7);
    return monthGrid.value.flat().filter(d => d.month === anchor.value.month);
  });

  const headingContext = computed<WeekCalendarHeadingContext>(() => {
    const days = period.value;
    return {
      view: currentView.value,
      start: midnight(days[0]),
      end: midnight(days[days.length - 1]),
      week: isoWeek(days[Math.floor((days.length - 1) / 2)]),
      locale: props.locale,
      timeZone: tz.value,
    };
  });

  const headingText = computed(() => {
    const ctx = headingContext.value;
    if (props.heading) return props.heading(ctx);
    const days = period.value;
    const first = dayAsDate(days[0]);
    if (ctx.view === 'day')
      return capitalize(
        fmt(
          { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
          first,
        ),
      );
    if (ctx.view === 'month')
      return capitalize(fmt({ month: 'long', year: 'numeric' }, first));
    // formatRange is ES2021; the package's TypeScript lib predates it.
    const formatter = new Intl.DateTimeFormat(props.locale, {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'short',
    }) as Intl.DateTimeFormat & { formatRange(a: Date, b: Date): string };
    const range = formatter.formatRange(
      first,
      dayAsDate(days[days.length - 1]),
    );
    return `${t.value.week(ctx.week)} · ${range}`;
  });

  // ── Navigation ───────────────────────────────────────────────────────────

  function setDate(day: CalendarDay) {
    const date = midnight(day);
    currentDate.value = date;
    emit('update:date', date);
    return date;
  }

  function navigate(action: WeekCalendarNavigateAction) {
    const step = action === 'previous' ? -1 : 1;
    const view = currentView.value;
    let day: CalendarDay;
    if (action === 'today') day = dayOf(clock.value ?? new Date(), tz.value);
    else if (view === 'month') day = addMonths(anchor.value, step);
    else day = addDays(anchor.value, step * (view === 'week' ? 7 : 1));
    emit('navigate', { action, date: setDate(day), view });
  }

  function setView(view: WeekCalendarView) {
    if (view === currentView.value) return;
    currentView.value = view;
    emit('update:view', view);
  }

  // ── Time grid (day and week) ─────────────────────────────────────────────

  const slotCount = computed(() =>
    Math.max(
      1,
      Math.floor(
        ((props.endHour - props.startHour) * 60) /
          Math.max(1, props.slotMinutes),
      ),
    ),
  );
  const slotMinute = (slot: number) =>
    props.startHour * 60 + slot * props.slotMinutes;

  const hours = computed(() =>
    Array.from({ length: slotCount.value }, (_, slot) => {
      const m = slotMinute(slot);
      return {
        slot,
        text: m % 60 === 0 ? pad(m / 60) : hhmm(m),
        label: `${hhmm(m)}–${hhmm(m + props.slotMinutes)}`,
      };
    }),
  );

  interface PlacedEvent {
    event: WeekCalendarEvent;
    slot: number;
    offset: number;
    span: number;
    lane: number;
    lanes: number;
  }

  function placeEvents(from: number, to: number): PlacedEvent[] {
    const slotMs = props.slotMinutes * MINUTE;
    const segments = overlapping(from, to).map(event => ({
      event,
      start: Math.max(event.start.getTime(), from),
      end: Math.min(event.end.getTime(), to),
    }));
    return packIntervals(segments).map(({ item, lane, lanes }) => {
      const slot = Math.min(
        Math.floor((item.start - from) / slotMs),
        slotCount.value - 1,
      );
      return {
        event: item.event,
        slot,
        offset: (item.start - from) / slotMs - slot,
        span: (item.end - item.start) / slotMs,
        lane,
        lanes,
      };
    });
  }

  const columns = computed(() => {
    const days = currentView.value === 'day' ? [anchor.value] : period.value;
    const slotMs = props.slotMinutes * MINUTE;
    return days.map(day => {
      const from = zonedInstant(day, slotMinute(0), tz.value).getTime();
      const to = zonedInstant(
        day,
        slotMinute(slotCount.value),
        tz.value,
      ).getTime();
      const nowMs = clock.value?.getTime();
      const showNow =
        nowMs !== undefined && isToday(day) && nowMs >= from && nowMs < to;
      return {
        day,
        key: utcKey(day),
        weekday: weekdayShort(day),
        number: dateNumber(day),
        label: fullDay(day),
        today: isToday(day),
        marker: props.dayMarker?.(midnight(day)),
        placed: placeEvents(from, to),
        nowAt: showNow ? (nowMs - from) / slotMs : null,
        list: eventsOn(day).map(accessibleName),
      };
    });
  });

  function utcKey(day: CalendarDay) {
    return `${day.year}-${day.month}-${day.day}`;
  }

  const eventsIn = (placed: PlacedEvent[], slot: number) =>
    placed.filter(e => e.slot === slot);

  /** The bar token of the event's state, for this event only. */
  const eventColor = ({ color, state = 'confirmed' }: WeekCalendarEvent) =>
    color ? { [`--gt-week-calendar-${state}-bar`]: color } : undefined;

  function eventStyle(e: PlacedEvent) {
    return {
      '--gt-wc-offset': e.offset,
      '--gt-wc-span': e.span,
      '--gt-wc-lane': e.lane,
      '--gt-wc-lanes': e.lanes,
    };
  }

  function slotOf(col: number, slot: number): WeekCalendarSlot {
    const day = columns.value[col].day;
    return {
      start: zonedInstant(day, slotMinute(slot), tz.value),
      end: zonedInstant(day, slotMinute(slot + 1), tz.value),
    };
  }

  // ── Month grid ───────────────────────────────────────────────────────────

  const monthRows = computed(() =>
    monthGrid.value.map(week =>
      week.map(day => {
        const events = eventsOn(day);
        return {
          day,
          key: utcKey(day),
          number: dateNumber(day),
          label: fullDay(day),
          outside: day.month !== anchor.value.month,
          today: isToday(day),
          shown: events.slice(0, MONTH_VISIBLE),
          more: Math.max(0, events.length - MONTH_VISIBLE),
          count: events.length,
        };
      }),
    ),
  );
  const monthHead = computed(() =>
    (monthGrid.value[0] ?? []).map(day => ({
      short: weekdayShort(day),
      long: weekdayLong(day),
    })),
  );

  // ── Roving focus ─────────────────────────────────────────────────────────

  const root = ref<HTMLElement | null>(null);
  const scroller = ref<HTMLElement | null>(null);
  const active = ref({ col: 0, row: 0 });

  const gridSize = computed(() =>
    currentView.value === 'month'
      ? { cols: 7, rows: monthRows.value.length }
      : { cols: columns.value.length, rows: slotCount.value },
  );

  /** The anchor day in the month grid, else today's column, else the first. */
  function resetActive() {
    if (currentView.value === 'month') {
      const row = monthGrid.value.findIndex(w =>
        w.some(d => sameDay(d, anchor.value)),
      );
      const col = monthGrid.value[row]?.findIndex(d =>
        sameDay(d, anchor.value),
      );
      active.value = { col: Math.max(0, col ?? 0), row: Math.max(0, row) };
    } else {
      const col = columns.value.findIndex(c => c.today);
      active.value = { col: Math.max(0, col), row: 0 };
    }
  }
  watch(() => [currentView.value, utcKey(period.value[0])], resetActive, {
    immediate: true,
  });

  const tabIndex = (col: number, row: number) =>
    active.value.col === col && active.value.row === row ? 0 : -1;

  /** True while the container query lays the days of the week out as rows. */
  function transposed() {
    if (!scroller.value) return false;
    return (
      getComputedStyle(scroller.value)
        .getPropertyValue('--gt-wc-transposed')
        .trim() === '1'
    );
  }

  function focusCell(col: number, row: number) {
    active.value = { col, row };
    nextTick(() => {
      root.value
        ?.querySelector<HTMLElement>(
          `[data-cell][data-col="${col}"][data-row="${row}"]`,
        )
        ?.focus();
    });
  }

  const clamp = (n: number, max: number) => Math.min(Math.max(n, 0), max);

  function moveFrom(cell: HTMLElement, e: KeyboardEvent) {
    let col = Number(cell.dataset.col);
    let row = Number(cell.dataset.row);
    const { cols, rows } = gridSize.value;
    const swap = currentView.value !== 'month' && transposed();
    const across = (d: number) => (swap ? (row += d) : (col += d));
    const down = (d: number) => (swap ? (col += d) : (row += d));
    const moves: Record<string, () => void> = {
      ArrowLeft: () => across(-1),
      ArrowRight: () => across(1),
      ArrowUp: () => down(-1),
      ArrowDown: () => down(1),
      Home: () => {
        col = 0;
        if (e.ctrlKey) row = 0;
      },
      End: () => {
        col = cols - 1;
        if (e.ctrlKey) row = rows - 1;
      },
    };
    const move = moves[e.key];
    if (!move) return false;
    move();
    focusCell(clamp(col, cols - 1), clamp(row, rows - 1));
    return true;
  }

  function onGridKeydown(e: KeyboardEvent) {
    const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-cell]');
    if (!cell) return;
    if ((e.key === 'Enter' || e.key === ' ') && e.target === cell) {
      e.preventDefault();
      activateCell(Number(cell.dataset.col), Number(cell.dataset.row));
      return;
    }
    if (moveFrom(cell, e)) e.preventDefault();
  }

  function activateCell(col: number, row: number) {
    active.value = { col, row };
    if (currentView.value === 'month') {
      setDate(monthRows.value[row][col].day);
      setView('day');
    } else if (props.selectable) {
      emit('select-slot', slotOf(col, row));
    }
  }

  function onEventClick(event: WeekCalendarEvent) {
    if (!event.disabled) emit('event-click', event);
  }
</script>

<template>
  <div
    ref="root"
    :class="[
      base,
      `${base}--${currentView}`,
      { [`${base}--selectable`]: selectable },
    ]"
  >
    <div :class="`${base}__toolbar`">
      <div :class="`${base}__nav`">
        <GTButton
          variant="outlined"
          size="sm"
          :aria-label="t.previous[currentView]"
          @click="navigate('previous')"
        >
          <GTIcon name="chevron-left" size="sm" />
        </GTButton>
        <GTButton variant="outlined" size="sm" @click="navigate('today')">
          {{ t.today }}
        </GTButton>
        <GTButton
          variant="outlined"
          size="sm"
          :aria-label="t.next[currentView]"
          @click="navigate('next')"
        >
          <GTIcon name="chevron-right" size="sm" />
        </GTButton>
      </div>
      <p :class="`${base}__heading`" aria-live="polite">
        <slot name="heading" v-bind="headingContext" :text="headingText">
          {{ headingText }}
        </slot>
      </p>
      <!-- The look of the GTTabs segment variant; a view switch is a set of
           toggle buttons, not tabs with panels. -->
      <div
        v-if="views.length > 1"
        :class="[`${p}-tabs`, `${p}-tabs--segment`, `${base}__views`]"
      >
        <div :class="`${p}-tabs__list`" role="group" :aria-label="t.viewSwitch">
          <button
            v-for="v in views"
            :key="v"
            type="button"
            :class="[
              `${p}-tabs__tab`,
              { [`${p}-tabs__tab--active`]: currentView === v },
            ]"
            :aria-pressed="currentView === v"
            @click="setView(v)"
          >
            {{ t.views[v] }}
          </button>
        </div>
      </div>
    </div>

    <div ref="scroller" :class="`${base}__scroller`">
      <!-- Day and week: rows are slots, cells are days. In the week view
           the container query swaps the placement on narrow screens. -->
      <div
        v-if="currentView !== 'month'"
        :class="`${base}__grid`"
        role="grid"
        :aria-label="`${t.grid}, ${headingText}`"
        :style="{ '--gt-wc-days': columns.length, '--gt-wc-slots': slotCount }"
        @keydown="onGridKeydown"
      >
        <div :class="`${base}__row`" role="row">
          <div :class="`${base}__corner`" role="columnheader">
            <span class="sr-only">{{ t.hours }}</span>
          </div>
          <div
            v-for="(col, c) in columns"
            :key="col.key"
            role="columnheader"
            :class="[`${base}__day`, { [`${base}__day--today`]: col.today }]"
            :style="{ '--gt-wc-col': c }"
          >
            <span :class="`${base}__weekday`" aria-hidden="true">{{
              col.weekday
            }}</span>
            <span :class="`${base}__date`" aria-hidden="true">{{
              col.number
            }}</span>
            <span class="sr-only"
              >{{ col.label }}{{ col.marker ? `, ${col.marker}` : '' }}</span
            >
          </div>
        </div>
        <div
          v-for="hour in hours"
          :key="hour.slot"
          :class="`${base}__row`"
          role="row"
        >
          <div
            role="rowheader"
            :class="`${base}__hour`"
            :style="{ '--gt-wc-row': hour.slot }"
            :aria-label="hour.label"
          >
            {{ hour.text }}
          </div>
          <div
            v-for="(col, c) in columns"
            :key="col.key"
            role="gridcell"
            data-cell
            :data-col="c"
            :data-row="hour.slot"
            :tabindex="tabIndex(c, hour.slot)"
            :class="[`${base}__cell`, { [`${base}__cell--today`]: col.today }]"
            :style="{ '--gt-wc-col': c, '--gt-wc-row': hour.slot }"
            @click.self="activateCell(c, hour.slot)"
          >
            <!-- Named by its content, so the marker and the events count. -->
            <span class="sr-only">{{ col.label }}, {{ hour.label }}</span
            >{{ ' ' }}
            <span
              v-if="hour.slot === 0 && col.marker"
              :class="`${base}__marker`"
              >{{ col.marker }}</span>{{ ' ' }}
            <button
              v-for="placed in eventsIn(col.placed, hour.slot)"
              :key="placed.event.id"
              type="button"
              :class="[
                `${base}__event`,
                `${base}__event--${placed.event.state ?? 'confirmed'}`,
                { [`${base}__event--disabled`]: placed.event.disabled },
              ]"
              :style="[eventStyle(placed), eventColor(placed.event)]"
              :aria-label="accessibleName(placed.event)"
              :aria-disabled="placed.event.disabled || undefined"
              @click="onEventClick(placed.event)"
            >
              <slot
                name="event"
                :event="placed.event"
                :time="timeRange(placed.event)"
              >
                <!-- The spaces keep the parts apart as words. -->
                <span :class="`${base}__time`">{{
                  timeRange(placed.event)
                }}</span>{{ ' ' }}
                <span v-if="placed.event.title" :class="`${base}__title`">{{
                  placed.event.title
                }}</span>{{ ' ' }}
                <span
                  v-if="placed.event.subtitle"
                  :class="`${base}__subtitle`"
                  >{{ placed.event.subtitle }}</span>{{ ' ' }}
                <span
                  v-if="placed.event.tag"
                  :class="[
                    `${p}-tag`,
                    `${p}-tag--sm`,
                    { [`${p}-tag--square`]: tagShape === 'square' },
                    `${base}__tag`,
                  ]"
                  >{{ placed.event.tag }}</span
                >
              </slot>
            </button>
            <span
              v-if="col.nowAt !== null && Math.floor(col.nowAt) === hour.slot"
              :class="`${base}__now`"
              :style="{ '--gt-wc-offset': col.nowAt - hour.slot }"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div
        v-else
        :class="`${base}__month`"
        role="grid"
        :aria-label="`${t.grid}, ${headingText}`"
        @keydown="onGridKeydown"
      >
        <div :class="`${base}__month-row`" role="row">
          <div
            v-for="head in monthHead"
            :key="head.long"
            role="columnheader"
            :class="`${base}__month-weekday`"
          >
            <span aria-hidden="true">{{ head.short }}</span>
            <span class="sr-only">{{ head.long }}</span>
          </div>
        </div>
        <div
          v-for="(week, r) in monthRows"
          :key="week[0].key"
          :class="`${base}__month-row`"
          role="row"
        >
          <div
            v-for="(cell, c) in week"
            :key="cell.key"
            role="gridcell"
            data-cell
            :data-col="c"
            :data-row="r"
            :tabindex="tabIndex(c, r)"
            :class="[
              `${base}__month-cell`,
              {
                [`${base}__month-cell--outside`]: cell.outside,
                [`${base}__month-cell--today`]: cell.today,
              },
            ]"
            @click.self="activateCell(c, r)"
          >
            <span :class="`${base}__month-date`" aria-hidden="true">{{
              cell.number
            }}</span>
            <span class="sr-only">{{ cell.label }}</span>
            <span
              v-if="cell.count"
              :class="`${base}__month-count`"
              aria-hidden="true"
              >{{ cell.count }}</span
            >
            <ul v-if="cell.shown.length" :class="`${base}__month-events`">
              <li v-for="event in cell.shown" :key="event.id">
                <button
                  type="button"
                  :class="[
                    `${base}__chip`,
                    `${base}__event--${event.state ?? 'confirmed'}`,
                    { [`${base}__event--disabled`]: event.disabled },
                  ]"
                  :style="eventColor(event)"
                  :aria-label="accessibleName(event)"
                  :aria-disabled="event.disabled || undefined"
                  @click="onEventClick(event)"
                >
                  <span :class="`${base}__time`">{{ timeRange(event) }}</span>
                  {{ event.title }}
                </button>
              </li>
            </ul>
            <span v-if="cell.more" :class="`${base}__more`">{{
              t.more(cell.more)
            }}</span>
          </div>
        </div>
      </div>
    </div>

    <ul v-if="currentView !== 'month'" class="sr-only" :aria-label="t.bookings">
      <li v-for="col in columns" :key="col.key">
        {{ col.label }}:
        <ul>
          <li v-for="(text, i) in col.list" :key="i">{{ text }}</li>
          <li v-if="!col.list.length">{{ col.marker ?? t.noEvents }}</li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-week-calendar {
    --gt-wc-axis: 3.5rem;
    --gt-wc-slot-size: 2.75rem;
    --gt-wc-line: #{tokens.color('border-light')};
    --gt-wc-today: color-mix(
      in srgb,
      #{tokens.color('primary')} 8%,
      transparent
    );

    position: relative; // holds the hidden label
    container: gt-week-calendar / inline-size;
    display: flex;
    flex-direction: column;
    gap: tokens.space('md');
    min-width: 0;
    font-family: tokens.font-family('base');
    font-size: tokens.font-size('sm');
    color: tokens.color('text');

    &__toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: tokens.space('sm') tokens.space('md');
    }

    &__nav {
      display: flex;
      gap: tokens.space('xs');
    }

    &__heading {
      flex: 1 1 auto;
      margin: 0;
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('lg');
      font-variant-numeric: tabular-nums;
    }

    &__views {
      margin-inline-start: auto;
    }

    &__scroller {
      position: relative; // holds the hidden label
      min-width: 0;
      overflow-x: auto;
      overscroll-behavior-x: contain;
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
    }

    // Values set inline per element have fallbacks so no declaration is
    // ever dropped.

    // ── Time grid ─────────────────────────────────────────────────────────
    // Lines are inset shadows, so a cell's height is exactly one slot and
    // an event's height can be a multiple of it.

    &__grid {
      display: grid;
      grid-template-columns:
        var(--gt-wc-axis)
        repeat(var(--gt-wc-days, 7), minmax(0, 1fr));
      grid-template-rows:
        auto
        repeat(var(--gt-wc-slots, 14), var(--gt-wc-slot-size));
    }

    &__row {
      display: contents;
    }

    &__corner {
      position: relative; // holds the hidden header
      grid-area: 1 / 1;
      box-shadow:
        inset -1px 0 var(--gt-wc-line),
        inset 0 -1px tokens.color('border-medium');
    }

    &__day {
      grid-row: 1;
      grid-column: calc(var(--gt-wc-col, 0) + 2);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      padding: tokens.space('xs');
      box-shadow:
        inset -1px 0 var(--gt-wc-line),
        inset 0 -1px tokens.color('border-medium');
    }

    &__weekday {
      color: tokens.color('text-secondary');
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('xs');
    }

    &__date {
      padding: 0 tokens.space('xs');
      border-radius: tokens.radius('xs');
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('lg');
      font-variant-numeric: tabular-nums;
    }

    &__day--today &__weekday {
      color: tokens.color('primary');
      font-weight: tokens.font-weight('bold');
    }

    &__day--today &__date {
      background: tokens.color('primary');
      color: tokens.color('on-primary');
    }

    &__hour {
      grid-column: 1;
      grid-row: calc(var(--gt-wc-row, 0) + 2);
      padding: tokens.space('xs') tokens.space('sm') 0 0;
      color: tokens.color('text-secondary');
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('xs');
      text-align: end;
      box-shadow: inset -1px 0 var(--gt-wc-line);
    }

    &__cell {
      position: relative;
      grid-column: calc(var(--gt-wc-col, 0) + 2);
      grid-row: calc(var(--gt-wc-row, 0) + 2);
      min-width: 0;
      box-shadow:
        inset -1px 0 var(--gt-wc-line),
        inset 0 -1px var(--gt-wc-line);

      &--today {
        background: var(--gt-wc-today);
      }

      &:focus-visible {
        z-index: 3;
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }
    }

    &--selectable &__cell {
      cursor: pointer;

      &:hover {
        background: color-mix(
          in srgb,
          tokens.color('primary') 12%,
          transparent
        );
      }
    }

    &__marker {
      display: block;
      padding-top: tokens.space('xs');
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      text-align: center;
      pointer-events: none;
    }

    &__event {
      position: absolute;
      z-index: 1;
      top: calc(var(--gt-wc-offset, 0) * 100%);
      left: calc(var(--gt-wc-lane, 0) / var(--gt-wc-lanes, 1) * 100% + 2px);
      width: calc(100% / var(--gt-wc-lanes, 1) - 4px);
      height: calc(var(--gt-wc-span, 1) * 100%);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      overflow: hidden;
      padding: tokens.space('xs') tokens.space('sm');
      border: 1px solid transparent;
      border-inline-start-width: 4px;
      border-radius: tokens.radius('sm');
      font: inherit;
      font-size: tokens.font-size('xs');
      line-height: tokens.line-height('tight');
      text-align: start;
      color: tokens.color('text');
      cursor: pointer;

      > * {
        flex-shrink: 0;
      }

      &:focus-visible {
        z-index: 3;
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 1px;
      }
    }

    // Before the state rules, which set the border colour and style.
    &__chip {
      border: 1px solid transparent;
      border-inline-start-width: 4px;
    }

    // State is shown by fill and border style and named in the accessible
    // name; never by colour alone: solid bar, dashed outline, stripes.
    // Each colour is a --gt-week-calendar-<state>-<part> token with a
    // fallback, so a theme sets it on :root or any ancestor.
    &__event--confirmed {
      background: var(
        --gt-week-calendar-confirmed-background,
        #{tokens.color('surface-alt')}
      );
      border-inline-start-color: var(
        --gt-week-calendar-confirmed-bar,
        #{tokens.color('primary')}
      );
      color: var(--gt-week-calendar-confirmed-text, #{tokens.color('text')});
    }

    &__event--pending {
      background: var(
        --gt-week-calendar-pending-background,
        #{tokens.color('surface')}
      );
      border-style: dashed;
      border-color: var(
        --gt-week-calendar-pending-bar,
        #{tokens.color('primary')}
      );
      color: var(--gt-week-calendar-pending-text, #{tokens.color('text')});
    }

    &__event--held {
      background: repeating-linear-gradient(
        135deg,
        var(--gt-week-calendar-held-background, #{tokens.color('surface-alt')})
          0 6px,
        transparent 6px 12px
      );
      border-inline-start-color: var(
        --gt-week-calendar-held-bar,
        #{tokens.color('border-strong')}
      );
      color: var(
        --gt-week-calendar-held-text,
        #{tokens.color('text-secondary')}
      );
    }

    &__event--disabled {
      cursor: default;
      opacity: 0.6;
    }

    &__time {
      font-family: tokens.font-family('mono');
      font-weight: tokens.font-weight('bold');
      font-variant-numeric: tabular-nums;
    }

    &__title,
    &__subtitle,
    &__tag {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    &__title {
      font-weight: tokens.font-weight('semibold');
    }

    &__subtitle {
      color: var(
        --gt-week-calendar-subtitle,
        #{tokens.color('text-secondary')}
      );
    }

    &__tag {
      white-space: nowrap;
    }

    &__now {
      position: absolute;
      z-index: 2;
      top: calc(var(--gt-wc-offset, 0) * 100%);
      left: 0;
      right: 0;
      height: 2px;
      background: tokens.color('primary');
      pointer-events: none;
    }

    // ── Month ─────────────────────────────────────────────────────────────

    &__month {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
    }

    &__month-row {
      display: contents;
    }

    &__month-weekday {
      padding: tokens.space('xs');
      color: tokens.color('text-secondary');
      font-family: tokens.font-family('mono');
      font-size: tokens.font-size('xs');
      text-align: center;
      box-shadow: inset 0 -1px tokens.color('border-medium');
    }

    &__month-cell {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      min-width: 0;
      min-height: 6.5rem;
      padding: tokens.space('xs');
      cursor: pointer;
      box-shadow:
        inset -1px 0 var(--gt-wc-line),
        inset 0 -1px var(--gt-wc-line);

      &--outside {
        color: tokens.color('text-secondary');
      }

      &--today {
        background: var(--gt-wc-today);
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: -2px;
      }
    }

    &__month-date {
      padding: 0 tokens.space('xs');
      border-radius: tokens.radius('xs');
      font-family: tokens.font-family('mono');
      pointer-events: none;
    }

    &__month-cell--today &__month-date {
      background: tokens.color('primary');
      color: tokens.color('on-primary');
    }

    &__month-count {
      display: none;
      min-width: 1.25rem;
      justify-content: center;
      border-radius: tokens.radius('full');
      background: tokens.color('surface-alt');
      color: tokens.color('text');
      font-size: tokens.font-size('xs');
      pointer-events: none;
    }

    &__month-events {
      display: flex;
      flex-direction: column;
      gap: 2px;
      width: 100%;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    &__chip {
      display: block;
      width: 100%;
      overflow: hidden;
      padding: 1px tokens.space('xs');
      border-radius: tokens.radius('xs');
      font: inherit;
      font-size: tokens.font-size('xs');
      white-space: nowrap;
      text-overflow: ellipsis;
      text-align: start;
      color: tokens.color('text');
      cursor: pointer;

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 1px;
      }
    }

    &__more {
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      pointer-events: none;
    }

    // ── Narrow: the week has days as rows, time runs across. A day keeps its
    // hours downwards, so it fits the width.

    @container gt-week-calendar (max-width: 40rem) {
      // Read by the keyboard handler to swap the arrow keys.
      &--week &__scroller {
        --gt-wc-transposed: 1;
      }

      &__views {
        flex-basis: 100%;
        margin-inline-start: 0;
      }

      &--week &__grid {
        width: max-content;
        min-width: 100%;
        grid-template-columns:
          var(--gt-wc-axis)
          repeat(var(--gt-wc-slots, 14), minmax(3.5rem, 1fr));
        grid-template-rows:
          auto
          repeat(var(--gt-wc-days, 7), minmax(4rem, auto));
      }

      &--week &__day {
        grid-row: calc(var(--gt-wc-col, 0) + 2);
        grid-column: 1;
        align-items: flex-start;
        justify-content: center;
        box-shadow:
          inset -1px 0 tokens.color('border-medium'),
          inset 0 -1px var(--gt-wc-line);
      }

      &--week &__day--today {
        background: var(--gt-wc-today);
      }

      &--week &__hour {
        grid-row: 1;
        grid-column: calc(var(--gt-wc-row, 0) + 2);
        padding: tokens.space('xs');
        text-align: start;
        box-shadow: inset 0 -1px tokens.color('border-medium');
      }

      &--week &__cell {
        grid-row: calc(var(--gt-wc-col, 0) + 2);
        grid-column: calc(var(--gt-wc-row, 0) + 2);
      }

      &--week &__marker {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        padding: 0 tokens.space('xs');
      }

      &--week &__event {
        top: calc(var(--gt-wc-lane, 0) / var(--gt-wc-lanes, 1) * 100% + 2px);
        left: calc(var(--gt-wc-offset, 0) * 100%);
        width: calc(var(--gt-wc-span, 1) * 100%);
        height: calc(100% / var(--gt-wc-lanes, 1) - 4px);
        gap: 0;
      }

      &--week &__title {
        white-space: nowrap;
      }

      // Short rows: time and title; the full text is in the accessible name.
      &--week &__subtitle,
      &--week &__tag {
        display: none;
      }

      &--week &__now {
        top: 0;
        bottom: 0;
        left: calc(var(--gt-wc-offset, 0) * 100%);
        right: auto;
        width: 2px;
        height: auto;
      }

      &__month-cell {
        min-height: 3.5rem;
      }

      &__month-events,
      &__more {
        display: none;
      }

      &__month-count {
        display: inline-flex;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        transition: none !important;
        animation: none !important;
      }
    }
  }
</style>
