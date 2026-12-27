import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { formatRelativeTime } from './relative-time';

const now = '2027-06-30T12:00:00Z';
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
/** The moment `ms` after `now`. */
const at = (ms: number) => new Date(Date.parse(now) + ms);

beforeEach(() => {
  vi.stubEnv('TZ', 'UTC');
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('formatRelativeTime', () => {
  it.each([
    [0, 'now'],
    [-MINUTE + 1, 'now'],
    [MINUTE - 1, 'now'],
    [-MINUTE, '1 minute ago'],
    [-HOUR + 1, '59 minutes ago'],
    [-HOUR, '1 hour ago'],
    [-DAY + 1, '23 hours ago'],
    [-DAY, '1 day ago'],
    [-2 * DAY + 1, '1 day ago'],
    [-7 * DAY + 1, '6 days ago'],
    [-7 * DAY, 'June 23, 2027'],
    [2 * HOUR, 'in 2 hours'],
    [3 * DAY, 'in 3 days'],
    [7 * DAY, 'July 7, 2027'],
  ])('%i ms away is "%s"', (ms, text) => {
    expect(formatRelativeTime(at(ms), { now })).toBe(text);
  });

  it('takes strings and dates, and counts from the clock by default', () => {
    vi.useFakeTimers({ now: new Date(now) });
    expect(formatRelativeTime('2027-06-27T12:00:00Z')).toBe('3 days ago');
    expect(formatRelativeTime(at(-DAY), { now: at(DAY) })).toBe('2 days ago');
  });

  it('writes the text and the date in the locale', () => {
    const danish = { now, locale: 'da-DK' };
    expect(formatRelativeTime(at(0), danish)).toBe('nu');
    expect(formatRelativeTime(at(-DAY), danish)).toBe('for 1 dag siden');
    expect(formatRelativeTime(at(-3 * DAY), danish)).toBe('for 3 dage siden');
    expect(formatRelativeTime(at(-9 * DAY), danish)).toBe('21. juni 2027');
  });

  it('has a short style', () => {
    expect(formatRelativeTime(at(-5 * MINUTE), { now, style: 'short' })).toBe(
      '5 min. ago',
    );
  });

  it('writes the date sooner, later or never', () => {
    const away = at(-60 * DAY);
    expect(formatRelativeTime(at(-DAY), { now, dateAfterDays: 1 })).toBe(
      'June 29, 2027',
    );
    expect(formatRelativeTime(away, { now, dateAfterDays: 61 })).toBe(
      '1 month ago',
    );
    const never = { now, dateAfterDays: Infinity };
    expect(formatRelativeTime(at(-29 * DAY), never)).toBe('29 days ago');
    expect(formatRelativeTime(at(-800 * DAY), never)).toBe('2 years ago');
  });

  it('writes the date in the chosen style', () => {
    const away = { now, dateStyle: 'medium' } as const;
    expect(formatRelativeTime('2027-01-01T12:00:00Z', away)).toBe(
      'Jan 1, 2027',
    );
    expect(
      formatRelativeTime('2027-01-01T12:00:00Z', { ...away, locale: 'da-DK' }),
    ).toBe('1. jan. 2027');
    expect(formatRelativeTime(at(-DAY), away)).toBe('1 day ago');
  });

  it('reads the date in the time zone', () => {
    const late = '2027-03-01T23:30:00Z';
    expect(
      formatRelativeTime(late, { now, timeZone: 'Europe/Copenhagen' }),
    ).toBe('March 2, 2027');
    expect(formatRelativeTime(late, { now, timeZone: 'UTC' })).toBe(
      'March 1, 2027',
    );
  });

  it('writes the date where the runtime has no relative times', () => {
    vi.stubGlobal('Intl', { DateTimeFormat: Intl.DateTimeFormat });
    expect(formatRelativeTime(at(-DAY), { now })).toBe('June 29, 2027');
  });

  it('refuses a date that is none', () => {
    expect(() => formatRelativeTime('soon', { now })).toThrow(RangeError);
    expect(() => formatRelativeTime(now, { now: 'soon' })).toThrow(RangeError);
  });
});
