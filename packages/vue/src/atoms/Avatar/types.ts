export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'square';

/**
 * A person, organisation or place shown as a photo or as initials. Falls back
 * to initials when the photo fails to load.
 */
export interface AvatarProps {
  /** Full name. Used for the initials and as the accessible name. */
  name?: string;
  /** Explicit initials (overrides the ones derived from `name`). Max 3 characters are shown. */
  initials?: string;
  /** Photo URL. Initials are shown instead if it is missing or fails to load. */
  src?: string;
  /** Alternative text for the photo. Defaults to `name`. */
  alt?: string;
  /** Size preset */
  size?: AvatarSize;
  /** `circle` for people, `square` for organisation or place logos */
  shape?: AvatarShape;
  /**
   * A person who is not known, or only invited: a question mark in a dashed
   * frame, instead of the photo and the initials
   */
  unknown?: boolean;
  /** Hide from assistive technology, e.g. when the name is shown next to it */
  decorative?: boolean;
}
