export type StatusLampState =
  'ok' | 'warning' | 'error' | 'idle' | 'busy' | 'scheduled';
export type StatusLampSize = 'sm' | 'md';

/** Small status dot with a label: ok, warning, error, idle, busy or scheduled. */
export interface StatusLampProps {
  /** What the lamp shows. Default `idle` */
  state?: StatusLampState;
  /** What the lamp is about, or the status in words (or use the default slot) */
  label?: string;
  /** Keep the label for screen readers only */
  labelHidden?: boolean;
  /**
   * The state in words for screen readers, read after the label; pass `''` when
   * the label already says it. Default per state: 'OK', 'Warning', 'Error',
   * 'Idle', 'Busy', 'Scheduled'
   */
  stateLabel?: string;
  /** Pulse while `busy` (off under prefers-reduced-motion) */
  pulse?: boolean;
  /** Size of the dot and the label */
  size?: StatusLampSize;
}
