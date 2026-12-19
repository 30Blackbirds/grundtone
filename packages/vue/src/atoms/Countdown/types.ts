/**
 * Counts down to zero and shows the time left as m:ss (h:mm:ss from an hour).
 * Screen readers hear it at the start, at set points and at zero, not every
 * second.
 */
export interface CountdownProps {
  /** Seconds to count down from. Ignored when `until` is set. */
  seconds?: number;
  /** Point in time to count down to (Date, ISO string or epoch ms) */
  until?: Date | string | number;
  /** Stop the clock; it resumes from where it stopped */
  paused?: boolean;
  /** Announce every this many seconds while time is left (0 turns it off) */
  announceInterval?: number;
  /** Extra seconds-left points to announce, e.g. [30, 10] */
  announceAt?: number[];
}

/** Props passed to the default and `done` slots. */
export interface CountdownSlotProps {
  /** Formatted time left, e.g. "1:05" */
  time: string;
  /** Whole seconds left */
  remaining: number;
}
