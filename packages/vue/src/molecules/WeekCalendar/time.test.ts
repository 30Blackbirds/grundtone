import { describe, expect, it } from 'vitest';
import {
  addMonths,
  dayOf,
  isoWeek,
  monthWeeks,
  packIntervals,
  startOfWeek,
  zonedInstant,
  zonedParts,
} from './time';

const CPH = 'Europe/Copenhagen';

describe('time zone arithmetic', () => {
  it('reads wall-clock parts in the given zone', () => {
    const p = zonedParts(new Date('2026-12-14T23:30:00Z'), CPH);
    expect(p).toEqual({ year: 2026, month: 12, day: 15, hour: 0, minute: 30 });
  });

  it('turns a wall-clock time in a zone into an instant', () => {
    const winter = { year: 2026, month: 12, day: 14 };
    expect(zonedInstant(winter, 10 * 60, CPH).toISOString()).toBe(
      '2026-12-14T09:00:00.000Z',
    );
    const summer = { year: 2026, month: 7, day: 1 };
    expect(zonedInstant(summer, 10 * 60, CPH).toISOString()).toBe(
      '2026-07-01T08:00:00.000Z',
    );
  });

  it('handles the daylight-saving change day', () => {
    // 29 March 2026: clocks go from 02:00 to 03:00 in Copenhagen.
    const day = { year: 2026, month: 3, day: 29 };
    expect(zonedInstant(day, 8 * 60, CPH).toISOString()).toBe(
      '2026-03-29T06:00:00.000Z',
    );
    expect(zonedInstant(day, 0, CPH).toISOString()).toBe(
      '2026-03-28T23:00:00.000Z',
    );
  });

  it('starts the week on the given weekday', () => {
    const tue = dayOf(new Date('2026-12-15T12:00:00Z'), CPH);
    expect(startOfWeek(tue, 1)).toEqual({ year: 2026, month: 12, day: 14 });
    expect(startOfWeek(tue, 0)).toEqual({ year: 2026, month: 12, day: 13 });
  });

  it('gives ISO week numbers', () => {
    expect(isoWeek({ year: 2026, month: 12, day: 14 })).toBe(51);
    expect(isoWeek({ year: 2027, month: 1, day: 1 })).toBe(53);
    expect(isoWeek({ year: 2027, month: 1, day: 4 })).toBe(1);
  });

  it('clamps the day when moving by months', () => {
    expect(addMonths({ year: 2027, month: 1, day: 31 }, 1)).toEqual({
      year: 2027,
      month: 2,
      day: 28,
    });
  });

  it('covers a month with whole weeks', () => {
    const weeks = monthWeeks({ year: 2026, month: 12, day: 15 }, 1);
    expect(weeks).toHaveLength(5);
    expect(weeks[0][0]).toEqual({ year: 2026, month: 11, day: 30 });
    expect(weeks[4][6]).toEqual({ year: 2027, month: 1, day: 3 });
  });
});

describe('packIntervals', () => {
  it('puts overlapping intervals in lanes and keeps others full width', () => {
    const packed = packIntervals([
      { id: 'a', start: 0, end: 10 },
      { id: 'b', start: 5, end: 15 },
      { id: 'c', start: 12, end: 20 },
      { id: 'd', start: 30, end: 40 },
    ]);
    const by = Object.fromEntries(packed.map(p => [p.item.id, p]));
    expect(by.a).toMatchObject({ lane: 0, lanes: 2 });
    expect(by.b).toMatchObject({ lane: 1, lanes: 2 });
    // c starts after a ends, so it reuses lane 0 in the same cluster.
    expect(by.c).toMatchObject({ lane: 0, lanes: 2 });
    expect(by.d).toMatchObject({ lane: 0, lanes: 1 });
  });

  it('lets back-to-back intervals share a lane', () => {
    const packed = packIntervals([
      { start: 0, end: 10 },
      { start: 10, end: 20 },
    ]);
    expect(packed.map(p => p.lanes)).toEqual([1, 1]);
  });
});
