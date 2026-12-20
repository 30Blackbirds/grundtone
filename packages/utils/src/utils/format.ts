import type { DateParts } from '../types';
import { isValidDate } from './validation';

/**
 * Formaterer et tal til en valuta string
 */
export const formatCurrency = (amount: number, currency = 'DKK'): string => {
  return new Intl.NumberFormat('da-DK', {
    style: 'currency',
    currency,
  }).format(amount);
};

/** Options for {@link formatDate}. */
export interface FormatDateOptions {
  /**
   * IANA time zone used to read the calendar day of a `Date` instance or a
   * full ISO timestamp. Defaults to `'Europe/Copenhagen'` (the library is
   * Danish-first). Ignored for bare `YYYY-MM-DD` strings, which are calendar
   * days and are never shifted.
   */
  timeZone?: string;
}

const DEFAULT_TIME_ZONE = 'Europe/Copenhagen';
const BARE_ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Formats a date in Danish long format, e.g. "30. juni 2027".
 *
 * - A bare `'YYYY-MM-DD'` string is a calendar day: it is formatted as is,
 *   without any time-zone shift, whatever the process time zone is.
 * - A `Date` or any other date string (e.g. a full ISO timestamp) is an
 *   instant: the calendar day is read in `options.timeZone`, default
 *   `'Europe/Copenhagen'`.
 *
 * @example
 * formatDate('2027-06-30'); // '30. juni 2027'
 * formatDate(new Date('2027-03-01T23:30:00Z')); // '2. marts 2027'
 * formatDate(new Date('2027-03-01T23:30:00Z'), { timeZone: 'UTC' }); // '1. marts 2027'
 */
export const formatDate = (
  date: Date | string,
  options: FormatDateOptions = {},
): string => {
  let instant: Date;
  let timeZone = options.timeZone ?? DEFAULT_TIME_ZONE;

  const bare = typeof date === 'string' ? BARE_ISO_DATE.exec(date) : null;
  if (bare) {
    // Pin the calendar day at UTC midnight and read it back in UTC.
    instant = new Date(Date.UTC(+bare[1], +bare[2] - 1, +bare[3]));
    timeZone = 'UTC';
  } else {
    instant = typeof date === 'string' ? new Date(date) : date;
  }

  return new Intl.DateTimeFormat('da-DK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone,
  }).format(instant);
};

/**
 * Converts day/month/year parts (as held by a date input) to an ISO calendar
 * date string `'YYYY-MM-DD'`.
 *
 * Reuses {@link isValidDate}: returns `null` when any part is empty, not
 * numeric, out of range or not a real date (e.g. 31 February). Parts must be
 * plain digits and the year at most four digits.
 *
 * @example
 * toIsoDate({ day: '5', month: '3', year: '1990' }); // '1990-03-05'
 * toIsoDate({ day: '31', month: '02', year: '1990' }); // null
 */
export const toIsoDate = (value: DateParts): string | null => {
  const { day, month, year } = value;
  if (![day, month, year].every(part => /^\d+$/.test(part.trim()))) {
    return null;
  }
  if (!isValidDate(day, month, year) || parseInt(year, 10) > 9999) return null;

  const pad = (part: string, length: number) =>
    String(parseInt(part, 10)).padStart(length, '0');
  return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`;
};

/**
 * Formaterer et telefonnummer til dansk format
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{2})(\d{2})(\d{2})(\d{2})$/);
  if (match) {
    return `${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
  }
  return phone;
};
