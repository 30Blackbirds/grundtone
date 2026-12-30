import type {
  ModalCloseIcon,
  ModalClosePosition,
  ModalTitleAlign,
} from '../Modal/types';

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
  /** Level of the title, to fit the headings around the card. Default 3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Window variant: quiet text after the title, such as a count */
  titleNote?: string;
  /** Image URL */
  image?: string;
  /** Image alt text (required if image provided) */
  imageAlt?: string;
  /** Image aspect ratio CSS value */
  imageAspect?: string;
  /** Accessible label */
  ariaLabel?: string;
  /**
   * Window variant: a close button in the title bar. It emits `close`; the card
   * does not hide itself. Not rendered in nav cards.
   */
  closable?: boolean;
  /** Accessible label for the close button. Default 'Close' */
  closeLabel?: string;
  /** Window variant: side of the title bar the close button sits on (default end) */
  closePosition?: ModalClosePosition;
  /** Window variant: a cross (default) or an empty square box in the close button */
  closeIcon?: ModalCloseIcon;
  /** Window variant: title at the start of the title bar (default) or centred in it */
  titleAlign?: ModalTitleAlign;
  /**
   * Window variant: the card is as high as its container, and the body fills
   * what is left below the title bar, without padding, and scrolls inside it.
   */
  fill?: boolean;
}
