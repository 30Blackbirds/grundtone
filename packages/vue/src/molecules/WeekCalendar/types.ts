import type { TagShape } from '../../atoms/Tag/types';

/** Which period the calendar shows. */
export type WeekCalendarView = 'day' | 'week' | 'month';

/** How firm a booking is. Shown by its look and named in its accessible name. */
export type WeekCalendarEventState = 'confirmed' | 'pending' | 'held';

export interface WeekCalendarEvent {
  /** Unique id */
  id: string | number;
  /** Start instant */
  start: Date;
  /** End instant (after `start`) */
  end: Date;
  /** Bold line under the time */
  title?: string;
  /** Second line */
  subtitle?: string;
  /** Short chip text, e.g. a booking kind */
  tag?: string;
  /** Default `'confirmed'` */
  state?: WeekCalendarEventState;
  /**
   * Any CSS colour, `var(--x)` too, in place of the state's bar colour, e.g. one
   * per place. Say the same in `title` or `tag`: colour is never the only sign
   */
  color?: string;
  /** Shown but not clickable */
  disabled?: boolean;
}

/** A slot picked by click or keyboard. */
export interface WeekCalendarSlot {
  start: Date;
  end: Date;
}

export type WeekCalendarNavigateAction = 'previous' | 'next' | 'today';

export interface WeekCalendarNavigateDetail {
  action: WeekCalendarNavigateAction;
  /** The new date in view (00:00 of that day in `timeZone`) */
  date: Date;
  view: WeekCalendarView;
}

/** Passed to `heading` and the `#heading` slot. */
export interface WeekCalendarHeadingContext {
  view: WeekCalendarView;
  /** First day shown, 00:00 in `timeZone` */
  start: Date;
  /** Last day shown, 00:00 in `timeZone` */
  end: Date;
  /** ISO 8601 week number of the middle day of the period */
  week: number;
  locale: string;
  timeZone: string;
}

/** Every visible and accessible text. English defaults; pass what you change. */
export interface WeekCalendarLabels {
  /** Previous-period button, per view */
  previous: Record<WeekCalendarView, string>;
  /** Next-period button, per view */
  next: Record<WeekCalendarView, string>;
  /** Today button */
  today: string;
  /** View switch buttons */
  views: Record<WeekCalendarView, string>;
  /** Accessible name of the view switch */
  viewSwitch: string;
  /** Accessible name of the calendar grid (the heading is added) */
  grid: string;
  /** Read out as the header of the column with the hours. Default 'Time' */
  hours?: string;
  /** Week number text in the default heading */
  week: (week: number) => string;
  /** State names used in accessible names */
  states: Record<WeekCalendarEventState, string>;
  /** A day without bookings in the screen-reader list */
  noEvents: string;
  /** Accessible name of the per-day booking list */
  bookings: string;
  /** Month view: events that did not fit */
  more: (count: number) => string;
}

/** Labels to override; the per-view and per-state records may be partial. */
export type WeekCalendarLabelsInput = Partial<
  Omit<WeekCalendarLabels, 'previous' | 'next' | 'views' | 'states'>
> & {
  previous?: Partial<WeekCalendarLabels['previous']>;
  next?: Partial<WeekCalendarLabels['next']>;
  views?: Partial<WeekCalendarLabels['views']>;
  states?: Partial<WeekCalendarLabels['states']>;
};

/**
 * Day, week and month calendar: events placed by time in a time zone, side by
 * side when they overlap, with slot picking and a keyboard grid.
 */
export interface WeekCalendarProps {
  /** Events to show; only these are rendered */
  events?: WeekCalendarEvent[];
  /** Date in view (v-model:date). Default today */
  date?: Date;
  /** Period shown (v-model:view) */
  view?: WeekCalendarView;
  /** Views offered in the switch; fewer than two hides it */
  views?: WeekCalendarView[];
  /** First hour shown, 0–23 */
  startHour?: number;
  /** Hour the grid ends at (exclusive), 1–24 */
  endHour?: number;
  /** Slot length in minutes */
  slotMinutes?: number;
  /** BCP 47 locale for names and dates */
  locale?: string;
  /** First day of the week: 0 = Sunday, 1 = Monday … */
  weekStartsOn?: number;
  /** IANA time zone. Default the browser's; pass it for server rendering */
  timeZone?: string;
  /** Current time, for the today mark and the now line. Default the clock */
  now?: Date;
  /** Short text for a day (gets 00:00 of the day), e.g. "Free" */
  dayMarker?: (day: Date) => string | undefined;
  /** Click or Enter/Space on a slot emits `select-slot` */
  selectable?: boolean;
  /** Texts, merged over the English defaults */
  labels?: WeekCalendarLabelsInput;
  /** Builds the toolbar heading; default "Week 51 · Dec 14 – 20" */
  heading?: (context: WeekCalendarHeadingContext) => string;
  /**
   * Accessible name of an event; default time, title, subtitle, tag, state.
   * Keep the visible text in it, in the same order (`time` is as shown).
   */
  eventLabel?: (event: WeekCalendarEvent, time: string) => string;
  /** Shape of the tag chip on an event, as GTTag's `shape` */
  tagShape?: TagShape;
}
