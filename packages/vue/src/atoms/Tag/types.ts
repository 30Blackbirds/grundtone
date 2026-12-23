export type TagSize = 'sm' | 'md';

export interface TagProps {
  /** Display text */
  label: string;
  /** Value emitted on events */
  value?: string;
  /** Optional icon name */
  icon?: string;
  /** Show dismiss (×) button */
  dismissible?: boolean;
  /**
   * Makes the tag a toggle button (`aria-pressed`) for filters, and says
   * whether it is on. Leave it out for a tag that is not a toggle.
   */
  selected?: boolean;
  /** Size preset */
  size?: TagSize;
  /** Disabled state */
  disabled?: boolean;
  /** Accessible label for the remove button; receives the tag label. Default 'Remove {label}' */
  removeLabel?: (label: string) => string;
}
