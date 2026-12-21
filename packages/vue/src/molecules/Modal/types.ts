export type ModalTransition =
  'fade' | 'scale' | 'slide-up' | 'slide-down' | 'slide-right' | 'none';

export type ModalVariant = 'default' | 'window';

export type ModalSize = 'sm' | 'md' | 'lg' | 'full';

export interface ModalProps {
  /** Controls visibility (v-model:open) */
  open: boolean;
  /** Dialog title (required for accessibility) */
  title: string;
  /** Persistent modal — only closeable via action buttons */
  persistent?: boolean;
  /** Enter/exit animation */
  transition?: ModalTransition;
  /** Accessible label override (defaults to title) */
  ariaLabel?: string;
  /** Accessible label for the close button */
  closeLabel?: string;
  /** `window`: title bar with the close button, strong border, hard shadow (as GTCard window) */
  variant?: ModalVariant;
  /** Dialog width: sm, md (default, the previous fixed width), lg, or full (viewport minus a spacing margin) */
  size?: ModalSize;
  /** CSS selector of the element inside the dialog to focus on open (default: the first focusable) */
  initialFocus?: string;
}
