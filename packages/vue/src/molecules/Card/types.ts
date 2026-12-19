/**
 * Visual style. `window` adds a title bar (the `title` as a heading, plus the
 * `titlebar` slot), a solid border and a hard offset shadow, all from theme
 * tokens.
 */
export type CardVariant = 'raised' | 'bordered' | 'flat' | 'window';

export interface CardProps {
  /**
   * Visual style variant: raised | bordered | flat | window. `window` adds a
   * title bar (title + `titlebar` slot), solid border and hard offset shadow.
   */
  variant?: CardVariant;
  /** Render as navigation card (entire card is clickable) */
  nav?: boolean;
  /** URL for navigation cards (renders as <a>) */
  href?: string;
  /** Opens in new tab (nav cards) */
  external?: boolean;
  /** Horizontal layout (image left, content right) */
  horizontal?: boolean;
  /** Subheading text above the title */
  subheading?: string;
  /** Card title (required). In the `window` variant it labels the title bar. */
  title: string;
  /** Image URL */
  image?: string;
  /** Image alt text (required if image provided) */
  imageAlt?: string;
  /** Image aspect ratio CSS value */
  imageAspect?: string;
  /** Accessible label */
  ariaLabel?: string;
}
