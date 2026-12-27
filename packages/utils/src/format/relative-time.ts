import { formatDate, type FormatDateOptions } from '../utils/format';

/** Options for {@link formatRelativeTime}. */
export interface FormatRelativeTimeOptions {
  /**
   * The moment to count from. Defaults to the current time. Pass the same one
   * on the server and in the browser when a page is rendered on both.
   */
  now?: Date | string;
  /** BCP 47 locale of the text and of the date. Defaults to `'en'`. */
  locale?: string;
  /** `'3 minutes ago'`, `'3 min. ago'` or `'3m ago'`. Defaults to `'long'`. */
  style?: Intl.RelativeTimeFormatStyle;
  /**
   * From this many days away, in both directions, the date is written instead.
   * Defaults to `7`; `Infinity` never writes the date.
   */
  dateAfterDays?: number;
  /** How that date is written, as in `formatDate`. Defaults to `'long'`. */
  dateStyle?: FormatDateOptions['dateStyle'];
  /** IANA time zone of that date, as in `formatDate`. Defaults to the runtime's. */
  timeZone?: string;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Largest first. Months and years are averages; nobody counts days that far. */
const UNITS = [
  ['year', 365.25 * DAY],
  ['month', 30.44 * DAY],
  ['day', DAY],
  ['hour', HOUR],
  ['minute', MINUTE],
] as const;

/**
 * Says how long ago, or how far ahead, a moment is: "3 days ago", "in 2 hours",
 * and "now" within a minute. Far away it writes the date with `formatDate`.
 *
 * Counts whole units that have passed, not calendar days: 47 hours ago is
 * "1 day ago". A day without a time (`'YYYY-MM-DD'`) counts from midnight UTC.
 *
 * Where the runtime has no `Intl.RelativeTimeFormat`, it writes the date.
 *
 * @throws {RangeError} For a date that cannot be parsed or an invalid locale.
 *
 * @example
 * const now = '2027-06-30T12:00:00Z';
 * formatRelativeTime('2027-06-30T11:59:30Z', { now }); // 'now'
 * formatRelativeTime('2027-06-27T12:00:00Z', { now }); // '3 days ago'
 * formatRelativeTime('2027-06-30T14:00:00Z', { now }); // 'in 2 hours'
 * formatRelativeTime('2027-06-27T12:00:00Z', { now, locale: 'da-DK' }); // 'for 3 dage siden'
 * formatRelativeTime('2027-05-01T12:00:00Z', { now }); // 'May 1, 2027'
 * formatRelativeTime('2027-01-01T12:00:00Z', { now, dateStyle: 'medium' }); // 'Jan 1, 2027'
 */
export const formatRelativeTime = (
  date: Date | string,
  options: FormatRelativeTimeOptions = {},
): string => {
  const {
    now = new Date(),
    locale = 'en',
    style = 'long',
    dateAfterDays = 7,
    dateStyle,
    timeZone,
  } = options;
  const distance = new Date(date).getTime() - new Date(now).getTime();
  if (Number.isNaN(distance)) throw new RangeError('Invalid time value');

  const away = Math.abs(distance);
  if (away >= dateAfterDays * DAY || !('RelativeTimeFormat' in Intl)) {
    return formatDate(date, { locale, timeZone, dateStyle });
  }

  const [unit, size] = UNITS.find(([, length]) => away >= length) ?? [
    'second',
    Infinity,
  ];
  // Only zero gets a word of its own ("now"). "Yesterday" would be wrong for
  // 47 hours ago, which can be the day before.
  return new Intl.RelativeTimeFormat(locale, {
    style,
    numeric: unit === 'second' ? 'auto' : 'always',
  }).format(Math.sign(distance) * Math.floor(away / size) || 0, unit);
};
