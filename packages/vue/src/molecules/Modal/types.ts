export type ModalTransition =
  | 'fade'
  | 'scale'
  | 'slide-up'
  | 'slide-down'
  | 'slide-right'
  | 'rise'
  | 'none';

export type ModalVariant = 'default' | 'window';

export type ModalClosePosition = 'start' | 'end';

export type ModalCloseIcon = 'cross' | 'box';

export type ModalTitleAlign = 'start' | 'center';

export type ModalSize = 'sm' | 'md' | 'lg' | 'full';

export interface ModalProps {
  /** Controls visibility (v-model:open) */
  open: boolean;
  /** Dialog title (required for accessibility) */
  title: string;
  /** Persistent modal — only closeable via action buttons */
  persistent?: boolean;
  /** Enter/exit animation (default scale). `rise` follows --rise-distance and --rise-duration */
  transition?: ModalTransition;
  /** Accessible label override (defaults to title) */
  ariaLabel?: string;
  /** Accessible label for the close button. Default 'Close' */
  closeLabel?: string;
  /** `window`: title bar with the close button, strong border, hard shadow (as GTCard window) */
  variant?: ModalVariant;
  /** Window variant: side of the title bar the close button sits on (default end) */
  closePosition?: ModalClosePosition;
  /** Window variant: a cross (default) or an empty square box in the close button */
  closeIcon?: ModalCloseIcon;
  /** Window variant: title at the start of the title bar (default) or centred in it */
  titleAlign?: ModalTitleAlign;
  /** Dialog width: sm, md (default, the previous fixed width), lg, or full (viewport minus a spacing margin) */
  size?: ModalSize;
  /** CSS selector of the element inside the dialog to focus on open (default: the first focusable) */
  initialFocus?: string;
}
