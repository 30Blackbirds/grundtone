import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { nextTick } from 'vue';
import WeekCalendar from './WeekCalendar.vue';
import type {
  WeekCalendarEvent,
  WeekCalendarProps,
  WeekCalendarSlot,
} from './types';
import { bands, people } from '../../../../../fixtures/rockfaker';

const CPH = 'Europe/Copenhagen';
// Tuesday 15 December 2026, 14:30 in Copenhagen (UTC+1).
const NOW = new Date('2026-12-15T13:30:00Z');
const at = (iso: string) => new Date(iso);
const iso = (d: unknown) => (d as Date).toISOString();

const events: WeekCalendarEvent[] = [
  {
    id: 'a',
    start: at('2026-12-14T09:00:00Z'), // Mon 10:00 Copenhagen
    end: at('2026-12-14T17:00:00Z'), // Mon 18:00
    title: bands[0].name,
    subtitle: people[0].fullName,
    tag: 'External',
  },
  {
    id: 'b',
    start: at('2026-12-15T13:00:00Z'), // Tue 14:00
    end: at('2026-12-15T15:00:00Z'), // Tue 16:00
    title: bands[1].name,
    state: 'pending',
  },
  {
    id: 'c',
    start: at('2026-12-15T14:00:00Z'), // Tue 15:00, overlaps b
    end: at('2026-12-15T16:00:00Z'),
    title: bands[2].name,
    state: 'held',
  },
];

const mounted: VueWrapper[] = [];
afterEach(() => {
  mounted.splice(0).forEach(w => w.unmount());
  document.body.innerHTML = '';
});

function render(
  props: Partial<WeekCalendarProps> = {},
  slots: Record<string, string> = {},
) {
  const w = mount(WeekCalendar, {
    props: { events, date: NOW, now: NOW, timeZone: CPH, ...props },
    slots,
    attachTo: document.body,
  });
  mounted.push(w);
  return w;
}

const cell = (w: VueWrapper, col: number, row: number) =>
  w.get(`[data-cell][data-col="${col}"][data-row="${row}"]`);
const dayHeads = (w: VueWrapper) => w.findAll('[role="columnheader"]').slice(1);
const heading = (w: VueWrapper) =>
  // Intl puts thin spaces around a range dash.
  w.get('.gt-week-calendar__heading').text().replace(/\s/g, ' ');
const button = (w: VueWrapper, text: string) =>
  w.findAll('button').find(b => b.text() === text)!;

// The calendar must not depend on the time zone of the process.
const processTz = process.env.TZ;
beforeAll(() => {
  process.env.TZ = 'America/New_York';
});
afterAll(() => {
  process.env.TZ = processTz;
});

describe('GTWeekCalendar week view', () => {
  it('renders seven day columns starting on Monday', () => {
    const heads = dayHeads(render());
    expect(heads).toHaveLength(7);
    expect(heads[0].text()).toContain('Mon');
    expect(heads[0].text()).toContain('14');
    expect(heads[6].text()).toContain('Sun');
    expect(heads[6].text()).toContain('20');
  });

  it('starts on Sunday when weekStartsOn is 0', () => {
    const heads = dayHeads(render({ weekStartsOn: 0 }));
    expect(heads[0].text()).toContain('Sun');
    expect(heads[0].text()).toContain('13');
  });

  it('renders one row per slot from startHour to endHour', () => {
    const hours = render()
      .findAll('[role="rowheader"]')
      .map(h => h.text());
    expect(hours).toHaveLength(14);
    expect(hours[0]).toBe('08');
    expect(hours[13]).toBe('21');
    const half = render({ slotMinutes: 30 }).findAll('[role="rowheader"]');
    expect(half).toHaveLength(28);
    expect(half[1].text()).toBe('08:30');
  });

  it('marks today', () => {
    const w = render();
    const today = dayHeads(w).filter(h =>
      h.classes().includes('gt-week-calendar__day--today'),
    );
    expect(today).toHaveLength(1);
    expect(today[0].text()).toContain('Tuesday, December 15');
    expect(cell(w, 1, 0).classes()).toContain('gt-week-calendar__cell--today');
    expect(cell(w, 0, 0).classes()).not.toContain(
      'gt-week-calendar__cell--today',
    );
  });

  it('places events by their time in the given time zone', () => {
    // 10:00 Copenhagen is slot 2 (08, 09, 10) of Monday.
    const ev = cell(render(), 0, 2).get('button');
    expect(ev.text()).toContain('10–18');
    expect(ev.text()).toContain(bands[0].name);
    expect(ev.attributes('style')).toContain('--gt-wc-span: 8');
    expect(ev.attributes('style')).toContain('--gt-wc-offset: 0');
  });

  it('moves events with the time zone', () => {
    // 09:00 UTC is slot 1.
    const ev = cell(render({ timeZone: 'UTC' }), 0, 1).get('button');
    expect(ev.text()).toContain('9–17');
  });

  it('packs overlapping events side by side', () => {
    const w = render();
    const style = (col: number, row: number) =>
      cell(w, col, row).get('button').attributes('style');
    expect(style(1, 6)).toContain('--gt-wc-lane: 0');
    expect(style(1, 6)).toContain('--gt-wc-lanes: 2');
    expect(style(1, 7)).toContain('--gt-wc-lane: 1');
    expect(style(1, 7)).toContain('--gt-wc-lanes: 2');
    expect(style(0, 2)).toContain('--gt-wc-lanes: 1');
  });

  it('names the state in the accessible name, not by colour alone', () => {
    const w = render();
    expect(cell(w, 0, 2).get('button').attributes('aria-label')).toBe(
      `10–18, ${bands[0].name}, ${people[0].fullName}, External, Confirmed`,
    );
    const pending = cell(w, 1, 6).get('button');
    expect(pending.attributes('aria-label')).toMatch(/, Pending$/);
    expect(pending.classes()).toContain('gt-week-calendar__event--pending');
    const held = cell(w, 1, 7).get('button');
    expect(held.attributes('aria-label')).toMatch(/, Held$/);
    expect(held.classes()).toContain('gt-week-calendar__event--held');
  });

  it('draws the tag as a pill unless tagShape is square', () => {
    const tag = (w: VueWrapper) => cell(w, 0, 2).get('.gt-tag');
    expect(tag(render()).classes()).not.toContain('gt-tag--square');
    expect(tag(render({ tagShape: 'square' })).classes()).toContain(
      'gt-tag--square',
    );
  });

  it('emits event-click, but not for a disabled event', async () => {
    const w = render({ events: [events[0], { ...events[1], disabled: true }] });
    await cell(w, 0, 2).get('button').trigger('click');
    await cell(w, 1, 6).get('button').trigger('click');
    expect(w.emitted('event-click')).toEqual([[events[0]]]);
    expect(w.emitted('select-slot')).toBeUndefined();
  });

  it('renders the #event slot inside the event button', () => {
    const w = render(
      {},
      {
        event: '<b class="custom">{{ params.event.id }} {{ params.time }}</b>',
      },
    );
    expect(w.get('.custom').text()).toBe('a 10–18');
    expect(w.get('.custom').element.closest('button')).not.toBeNull();
  });

  it('draws the current-time line in today at the right place', () => {
    const w = render();
    const lines = w.findAll('.gt-week-calendar__now');
    expect(lines).toHaveLength(1);
    expect(lines[0].attributes('aria-hidden')).toBe('true');
    // 14:30 is half way through slot 6 (14:00) on Tuesday.
    expect(lines[0].element.parentElement).toBe(cell(w, 1, 6).element);
    expect(lines[0].attributes('style')).toContain('--gt-wc-offset: 0.5');
  });

  it('has no current-time line outside the visible hours', () => {
    const w = render({ now: at('2026-12-15T22:30:00Z') });
    expect(w.find('.gt-week-calendar__now').exists()).toBe(false);
  });

  it('shows the day marker and lists each day for screen readers', () => {
    const wednesday = at('2026-12-15T23:00:00Z').getTime();
    const w = render({
      dayMarker: d => (d.getTime() === wednesday ? 'Free' : undefined),
    });
    expect(cell(w, 2, 0).get('.gt-week-calendar__marker').text()).toBe('Free');
    const list = w.get('ul.sr-only');
    expect(list.attributes('aria-label')).toBe('Bookings by day');
    expect(list.text()).toContain(
      `Monday, December 14: 10–18, ${bands[0].name}`,
    );
    expect(list.text()).toContain('Wednesday, December 16: Free');
    expect(list.text()).toContain('Thursday, December 17: No bookings');
  });
});

describe('GTWeekCalendar locale and heading', () => {
  it('builds the English week heading', () => {
    expect(heading(render())).toBe('Week 51 · Dec 14 – 20');
  });

  it('uses Danish names and headings', () => {
    const w = render({ locale: 'da', labels: { week: n => `Uge ${n}` } });
    const heads = dayHeads(w);
    expect(heads[0].text()).toContain('Man');
    expect(heads[0].text()).toContain('14.');
    expect(heads[1].text()).toContain('Tir');
    expect(heading(w)).toBe('Uge 51 · 14.–20. dec.');
  });

  it('takes a heading formatter', () => {
    expect(heading(render({ heading: c => `${c.view} ${c.week}` }))).toBe(
      'week 51',
    );
  });

  it('renders the #heading slot with the context', () => {
    const w = render(
      {},
      { heading: '<em>{{ params.week }} / {{ params.text }}</em>' },
    );
    expect(w.get('.gt-week-calendar__heading em').text()).toMatch(
      /^51 \/ Week 51/,
    );
  });

  it('merges labels over the English defaults', () => {
    const w = render({
      labels: { today: 'I dag', previous: { week: 'Forrige uge' } },
    });
    expect(button(w, 'I dag').exists()).toBe(true);
    expect(w.find('[aria-label="Forrige uge"]').exists()).toBe(true);
    expect(w.find('[aria-label="Next week"]').exists()).toBe(true);
  });
});

describe('GTWeekCalendar navigation', () => {
  it('moves a week back and forth and to today', async () => {
    const w = render({ date: at('2026-12-02T12:00:00Z') });
    await w.get('[aria-label="Next week"]').trigger('click');
    await w.get('[aria-label="Previous week"]').trigger('click');
    await button(w, 'Today').trigger('click');
    const dates = w.emitted('update:date')!.map(([d]) => iso(d));
    expect(dates).toEqual([
      '2026-12-08T23:00:00.000Z', // 9 Dec, 00:00 Copenhagen
      '2026-12-01T23:00:00.000Z',
      '2026-12-14T23:00:00.000Z',
    ]);
    const actions = w.emitted('navigate')!.map(([d]) => d);
    expect(actions[0]).toMatchObject({ action: 'next', view: 'week' });
    expect(actions[1]).toMatchObject({ action: 'previous' });
    expect(actions[2]).toMatchObject({ action: 'today' });
  });

  it('switches view with the segmented switch', async () => {
    const w = render();
    expect(w.get('[role="group"]').attributes('aria-label')).toBe('View');
    const day = button(w, 'Day');
    expect(day.attributes('aria-pressed')).toBe('false');
    expect(button(w, 'Week').attributes('aria-pressed')).toBe('true');
    await day.trigger('click');
    expect(w.emitted('update:view')).toEqual([['day']]);
    expect(day.attributes('aria-pressed')).toBe('true');
  });

  it('hides the switch for a single view', () => {
    expect(
      render({ views: ['week'] })
        .find('[role="group"]')
        .exists(),
    ).toBe(false);
  });

  it('moves a day in day view', async () => {
    const w = render({ view: 'day' });
    await w.get('[aria-label="Next day"]').trigger('click');
    expect(iso(w.emitted('update:date')![0][0])).toBe(
      '2026-12-15T23:00:00.000Z',
    );
  });
});

describe('GTWeekCalendar day view', () => {
  it('shows one column for the date in view', () => {
    const w = render({ view: 'day' });
    const heads = dayHeads(w);
    expect(heads).toHaveLength(1);
    expect(heads[0].text()).toContain('Tue');
    expect(w.findAll('.gt-week-calendar__event')).toHaveLength(2);
    expect(heading(w)).toBe('Tuesday, December 15, 2026');
  });
});

describe('GTWeekCalendar colour per event', () => {
  const coloured = events.map((event, i) => ({
    ...event,
    color: ['teal', 'var(--color-warning)', undefined][i],
  }));

  it.each(['day', 'week', 'month'] as const)(
    'sets the bar of the state for that event only in the %s view',
    view => {
      const w = render({ events: coloured, view });
      const style = (state: string) =>
        w
          .findAll<HTMLElement>(`button[class*="__event--${state}"]`)
          .map(event =>
            event.element.style.getPropertyValue(
              `--gt-week-calendar-${state}-bar`,
            ),
          );
      expect(style('pending')).toEqual(['var(--color-warning)']);
      expect(style('held')).toEqual(['']);
      // Monday is not in the day view.
      expect(style('confirmed')).toEqual(view === 'day' ? [] : ['teal']);
    },
  );
});

describe('GTWeekCalendar month view', () => {
  it('lists events per day and opens a day', async () => {
    const w = render({ view: 'month' });
    expect(heading(w)).toBe('December 2026');
    expect(w.findAll('[role="row"]')).toHaveLength(6); // head + 5 weeks
    const tue = w
      .findAll('[role="gridcell"]')
      .find(c => c.text().includes('Tuesday, December 15'))!;
    expect(tue.classes()).toContain('gt-week-calendar__month-cell--today');
    expect(tue.findAll('button')).toHaveLength(2);
    await tue.trigger('click');
    expect(w.emitted('update:view')).toEqual([['day']]);
    expect(iso(w.emitted('update:date')![0][0])).toBe(
      '2026-12-14T23:00:00.000Z',
    );
  });

  it('moves by month, clamping the day', async () => {
    const w = render({ view: 'month', date: at('2027-01-31T12:00:00Z') });
    await w.get('[aria-label="Next month"]').trigger('click');
    expect(iso(w.emitted('update:date')![0][0])).toBe(
      '2027-02-27T23:00:00.000Z',
    );
  });
});

describe('GTWeekCalendar slots and keyboard', () => {
  it('emits select-slot on click when selectable', async () => {
    const w = render({ selectable: true });
    await cell(w, 3, 4).trigger('click'); // Thursday 12:00
    const [[slot]] = w.emitted('select-slot') as [[WeekCalendarSlot]];
    expect(iso(slot.start)).toBe('2026-12-17T11:00:00.000Z');
    expect(iso(slot.end)).toBe('2026-12-17T12:00:00.000Z');
  });

  it('does not emit select-slot when not selectable', async () => {
    const w = render();
    await cell(w, 3, 4).trigger('click');
    expect(w.emitted('select-slot')).toBeUndefined();
  });

  it('selects a slot with Enter and Space', async () => {
    const w = render({ selectable: true, slotMinutes: 30 });
    await cell(w, 0, 0).trigger('keydown', { key: 'Enter' });
    await cell(w, 0, 1).trigger('keydown', { key: ' ' });
    const starts = (w.emitted('select-slot') as [WeekCalendarSlot][]).map(
      ([s]) => iso(s.start),
    );
    expect(starts).toEqual([
      '2026-12-14T07:00:00.000Z',
      '2026-12-14T07:30:00.000Z',
    ]);
  });

  it('has one tab stop, on today', () => {
    const focusable = render().findAll('[data-cell][tabindex="0"]');
    expect(focusable).toHaveLength(1);
    expect(focusable[0].attributes('data-col')).toBe('1');
    expect(focusable[0].text()).toBe('Tuesday, December 15, 08:00–09:00');
  });

  async function press(
    w: VueWrapper,
    key: string,
    init: KeyboardEventInit = {},
  ) {
    const from = document.activeElement?.closest('[data-cell]')
      ? document.activeElement
      : w.get('[data-cell][tabindex="0"]').element;
    from.dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, ...init }),
    );
    await nextTick();
    await nextTick();
    const el = document.activeElement as HTMLElement;
    return [el.dataset.col, el.dataset.row];
  }

  it('moves between days with Left/Right and slots with Up/Down', async () => {
    const w = render();
    expect(await press(w, 'ArrowRight')).toEqual(['2', '0']);
    expect(await press(w, 'ArrowDown')).toEqual(['2', '1']);
    await press(w, 'ArrowUp');
    expect(await press(w, 'ArrowUp')).toEqual(['2', '0']); // clamps
    expect(await press(w, 'End')).toEqual(['6', '0']);
    expect(await press(w, 'ArrowRight')).toEqual(['6', '0']); // clamps
    expect(await press(w, 'Home')).toEqual(['0', '0']);
    expect(await press(w, 'End', { ctrlKey: true })).toEqual(['6', '13']);
    expect(w.findAll('[data-cell][tabindex="0"]')).toHaveLength(1);
  });

  it('moves from an event to the next day', async () => {
    const w = render();
    const ev = cell(w, 0, 2).get('button').element as HTMLElement;
    ev.focus();
    expect(await press(w, 'ArrowRight')).toEqual(['1', '2']);
  });

  it('moves by week rows in the month grid', async () => {
    const w = render({ view: 'month' });
    const start = w.get('[data-cell][tabindex="0"]').attributes();
    expect([start['data-col'], start['data-row']]).toEqual(['1', '2']);
    expect(await press(w, 'ArrowDown')).toEqual(['1', '3']);
  });
});

// The axe rule for this (WCAG 2.5.3) needs a browser: see accessible-names.test.ts.
describe('GTWeekCalendar accessible names', () => {
  it('names a cell by day, hour, marker and events', () => {
    const w = render({ dayMarker: () => 'Free', startHour: 14 });
    const first = cell(w, 1, 0);
    expect(first.attributes('aria-label')).toBeUndefined();
    expect(first.text()).toMatch(/^Tuesday, December 15, 14:00–15:00\s+Free\s/);
    expect(
      first.find('.gt-week-calendar__marker').attributes(),
    ).not.toHaveProperty('aria-hidden');
  });

  it('gives eventLabel the time as it is shown', () => {
    const w = render({ eventLabel: (e, time) => `${time} ${e.id}` });
    const ev = cell(w, 0, 2).get('button');
    expect(ev.attributes('aria-label')).toBe('10–18 a');
    expect(ev.get('.gt-week-calendar__time').text()).toBe('10–18');
  });

  it('has a header over the hours, for screen readers', () => {
    const corner = (w: VueWrapper) => w.get('[role="columnheader"]');
    expect(corner(render()).text()).toBe('Time');
    expect(corner(render({ labels: { hours: 'Tid' } })).text()).toBe('Tid');
  });
});
