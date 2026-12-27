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
   * full ISO timestamp. Defaults to the zone of the runtime: the reader's in
   * a browser, the server's on a server. Ignored for bare `YYYY-MM-DD`
   * strings, which are calendar days and are never shifted.
   */
  timeZone?: string;
  /** BCP 47 locale the date is written in. Defaults to `'da-DK'`. */
  locale?: string;
  /**
   * How much is written: `'30 June 2027'` (`'long'`), `'30 Jun 2027'`
   * (`'medium'`), `'30/06/2027'` (`'short'`), or with the weekday (`'full'`).
   * Defaults to `'long'`.
   */
  dateStyle?: Intl.DateTimeFormatOptions['dateStyle'];
  /**
   * Add the time of day (hours and minutes, in the clock the locale uses).
   * Ignored for bare `YYYY-MM-DD` strings, which have no time.
   */
  time?: boolean;
}

const DEFAULT_LOCALE = 'da-DK';
const BARE_ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Formats a date in long format, e.g. "30. juni 2027", in Danish unless
 * `options.locale` says otherwise. `options.time` adds the time of day.
 *
 * - A bare `'YYYY-MM-DD'` string is a calendar day: it is formatted as is,
 *   without any time-zone shift, whatever the process time zone is.
 * - A `Date` or any other date string (e.g. a full ISO timestamp) is an
 *   instant: the calendar day is read in `options.timeZone`, default
 *   the runtime's own zone, summer time included. Pass it when a server renders
 *   the date, or the server and the browser can write different days.
 *
 * @throws {RangeError} For a date that cannot be parsed, an unknown time zone or
 *   an invalid locale.
 *
 * @example
 * formatDate('2027-06-30'); // '30. juni 2027'
 * formatDate(new Date('2027-03-01T23:30:00Z'), { timeZone: 'Europe/Copenhagen' }); // '2. marts 2027'
 * formatDate(new Date('2027-03-01T23:30:00Z'), { timeZone: 'UTC' }); // '1. marts 2027'
 * formatDate('2027-06-30', { dateStyle: 'medium' }); // '30. jun. 2027'
 * formatDate('2027-06-30T12:30:00Z', { time: true }); // '30. juni 2027 kl. 14.30' in Denmark
 * formatDate('2027-06-30T12:30:00Z', { time: true, locale: 'en-GB' }); // '30 June 2027 at 14:30' in Denmark
 */
export const formatDate = (
  date: Date | string,
  options: FormatDateOptions = {},
): string => {
  let instant: Date;
  let timeZone = options.timeZone;

  const bare = typeof date === 'string' ? BARE_ISO_DATE.exec(date) : null;
  if (bare) {
    // Pin the calendar day at UTC midnight and read it back in UTC.
    instant = new Date(Date.UTC(+bare[1], +bare[2] - 1, +bare[3]));
    timeZone = 'UTC';
  } else {
    instant = typeof date === 'string' ? new Date(date) : date;
  }

  // Intl does not mix a time style with separate date fields. The long date
  // style writes the same date as the fields do.
  const fields: Intl.DateTimeFormatOptions =
    options.dateStyle || (options.time && !bare)
      ? {
          dateStyle: options.dateStyle ?? 'long',
          timeStyle: options.time && !bare ? 'short' : undefined,
        }
      : { year: 'numeric', month: 'long', day: 'numeric' };
  return new Intl.DateTimeFormat(options.locale ?? DEFAULT_LOCALE, {
    ...fields,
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

const BYTE_UNITS = ['B', 'KB', 'MB', 'GB'] as const;

/**
 * Formats a byte count with 1024-based units (B, KB, MB, GB): one decimal
 * below 10, whole numbers from 10 up, and whole bytes. Uses the Danish decimal
 * comma by default, like the other formatters here.
 *
 * @example
 * formatBytes(512); // '512 B'
 * formatBytes(1536); // '1,5 KB'
 * formatBytes(5 * 1024 * 1024); // '5,0 MB'
 * formatBytes(42 * 1024 * 1024); // '42 MB'
 * formatBytes(1536, 'en-GB'); // '1.5 KB'
 */
export const formatBytes = (bytes: number, locale = 'da-DK'): string => {
  let value = Number.isFinite(bytes) && bytes > 0 ? bytes : 0;
  let unit = 0;
  while (value >= 1024 && unit < BYTE_UNITS.length - 1) {
    value /= 1024;
    unit++;
  }
  let digits = unit === 0 ? 0 : value < 10 ? 1 : 0;
  // 1023.7 KB would round to "1.024 KB": show the next unit instead.
  if (unit < BYTE_UNITS.length - 1 && Math.round(value) >= 1024) {
    value /= 1024;
    unit++;
    digits = 1;
  }
  const text = new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: false,
  }).format(value);
  return `${text} ${BYTE_UNITS[unit]}`;
};
