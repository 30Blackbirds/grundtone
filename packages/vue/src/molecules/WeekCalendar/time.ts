/**
 * Time-zone aware calendar arithmetic for GTWeekCalendar, on the standard
 * `Date` and `Intl` APIs only. A calendar day is a `CalendarDay` (year, month
 * 1–12, day); instants are `Date`s. Nothing here reads the time zone of the
 * process except `defaultTimeZone()`.
 */

export interface CalendarDay {
  year: number;
  /** 1–12 */
  month: number;
  day: number;
}

export interface ZonedParts extends CalendarDay {
  hour: number;
  minute: number;
}

const MINUTE = 60_000;
const DAY = 86_400_000;

const partsFormatters = new Map<string, Intl.DateTimeFormat>();

function partsFormatter(timeZone: string): Intl.DateTimeFormat {
  let f = partsFormatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    });
    partsFormatters.set(timeZone, f);
  }
  return f;
}

/** The time zone of the browser or process, `'UTC'` if it cannot be read. */
export function defaultTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
}

/** Wall-clock parts of an instant in `timeZone`. */
export function zonedParts(instant: Date, timeZone: string): ZonedParts {
  const parts: Record<string, number> = {};
  for (const p of partsFormatter(timeZone).formatToParts(instant)) {
    if (p.type !== 'literal') parts[p.type] = Number(p.value);
  }
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour % 24,
    minute: parts.minute,
  };
}

/** Milliseconds of `day` at 00:00 UTC: a time-zone free key for the day. */
export function utcMidnight(day: CalendarDay): number {
  return Date.UTC(day.year, day.month - 1, day.day);
}

function fromUtcMidnight(ms: number): CalendarDay {
  const d = new Date(ms);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  };
}

/** Offset of `timeZone` from UTC at `instant`, in milliseconds. */
function zoneOffset(instant: number, timeZone: string): number {
  const p = zonedParts(new Date(instant), timeZone);
  const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  return wall - Math.floor(instant / MINUTE) * MINUTE;
}

/**
 * The instant at which the wall clock in `timeZone` shows `minutes` past
 * midnight on `day`. A time skipped by a daylight-saving change resolves to
 * an instant next to the gap.
 */
export function zonedInstant(
  day: CalendarDay,
  minutes: number,
  timeZone: string,
): Date {
  const wall = utcMidnight(day) + minutes * MINUTE;
  const first = wall - zoneOffset(wall, timeZone);
  return new Date(wall - zoneOffset(first, timeZone));
}

/** The calendar day of `instant` in `timeZone`. */
export function dayOf(instant: Date, timeZone: string): CalendarDay {
  const { year, month, day } = zonedParts(instant, timeZone);
  return { year, month, day };
}

export function addDays(day: CalendarDay, n: number): CalendarDay {
  return fromUtcMidnight(utcMidnight(day) + n * DAY);
}

/** Same day of month `n` months away, clamped to the month's last day. */
export function addMonths(day: CalendarDay, n: number): CalendarDay {
  const first = new Date(Date.UTC(day.year, day.month - 1 + n, 1));
  const last = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
  ).getUTCDate();
  return {
    year: first.getUTCFullYear(),
    month: first.getUTCMonth() + 1,
    day: Math.min(day.day, last),
  };
}

export function sameDay(a: CalendarDay, b: CalendarDay): boolean {
  return utcMidnight(a) === utcMidnight(b);
}

/** 0 = Sunday … 6 = Saturday */
export function weekdayOf(day: CalendarDay): number {
  return new Date(utcMidnight(day)).getUTCDay();
}

/** First day of the week that holds `day`. */
export function startOfWeek(
  day: CalendarDay,
  weekStartsOn: number,
): CalendarDay {
  return addDays(day, -((weekdayOf(day) - weekStartsOn + 7) % 7));
}

/** ISO 8601 week number of `day`. */
export function isoWeek(day: CalendarDay): number {
  const thursday = addDays(day, 3 - ((weekdayOf(day) + 6) % 7));
  const jan1 = Date.UTC(thursday.year, 0, 1);
  return Math.floor((utcMidnight(thursday) - jan1) / DAY / 7) + 1;
}

/** `count` consecutive days from `start`. */
export function daysFrom(start: CalendarDay, count: number): CalendarDay[] {
  return Array.from({ length: count }, (_, i) => addDays(start, i));
}

/** Weeks (rows of 7 days) covering the month of `day`. */
export function monthWeeks(
  day: CalendarDay,
  weekStartsOn: number,
): CalendarDay[][] {
  const first = { ...day, day: 1 };
  const last = addDays(addMonths(first, 1), -1);
  const weeks: CalendarDay[][] = [];
  let start = startOfWeek(first, weekStartsOn);
  while (utcMidnight(start) <= utcMidnight(last)) {
    weeks.push(daysFrom(start, 7));
    start = addDays(start, 7);
  }
  return weeks;
}

/** `day` at 12:00 UTC, for formatting names with `timeZone: 'UTC'`. */
export function dayAsDate(day: CalendarDay): Date {
  return new Date(utcMidnight(day) + DAY / 2);
}

// ── Overlap packing ────────────────────────────────────────────────────────

export interface Interval {
  start: number;
  end: number;
}

export interface Packed<T> {
  item: T;
  /** 0-based lane within its overlap cluster. */
  lane: number;
  /** Number of lanes in its overlap cluster. */
  lanes: number;
}

/**
 * Lays overlapping intervals out side by side. Intervals that overlap,
 * directly or through others, form a cluster; each gets the first lane free
 * at its start, and all intervals in a cluster share its lane count so their
 * widths match.
 */
export function packIntervals<T extends Interval>(
  items: readonly T[],
): Packed<T>[] {
  const sorted = [...items].sort((a, b) => a.start - b.start || b.end - a.end);
  const result: Packed<T>[] = [];
  let cluster: Packed<T>[] = [];
  let laneEnds: number[] = [];
  let clusterEnd = -Infinity;

  const close = () => {
    for (const p of cluster) p.lanes = laneEnds.length;
    result.push(...cluster);
    cluster = [];
    laneEnds = [];
  };

  for (const item of sorted) {
    if (item.start >= clusterEnd) close();
    clusterEnd = cluster.length ? Math.max(clusterEnd, item.end) : item.end;
    let lane = laneEnds.findIndex(end => end <= item.start);
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = item.end;
    cluster.push({ item, lane, lanes: 0 });
  }
  close();
  return result;
}
