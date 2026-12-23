export type TagSize = 'sm' | 'md';

/** `pill` is round; `square` has small corners and the mono font. */
export type TagShape = 'pill' | 'square';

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
  /** Corner shape: round pill or square with the mono font */
  shape?: TagShape;
  /** Disabled state */
  disabled?: boolean;
  /** Accessible label for the remove button; receives the tag label. Default 'Remove {label}' */
  removeLabel?: (label: string) => string;
}
