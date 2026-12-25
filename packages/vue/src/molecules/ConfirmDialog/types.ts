import type {
  ModalCloseIcon,
  ModalClosePosition,
  ModalTitleAlign,
  ModalTransition,
  ModalVariant,
} from '../Modal/types';

export interface ConfirmDialogProps {
  /** Controls visibility (v-model:open). */
  open: boolean;
  /** Dialog title / question. */
  title: string;
  /** Optional supporting message below the title (or use the default slot). */
  message?: string;
  /** Confirm button label. Default 'Confirm' */
  confirmLabel?: string;
  /** Cancel button label. Default 'Cancel' */
  cancelLabel?: string;
  /** Accessible name of the close button, as on GTModal. Default 'Close' */
  closeLabel?: string;
  /**
   * Destructive actions (delete, revoke) render the confirm button in the
   * negative variant so the consequence reads before the click.
   */
  destructive?: boolean;
  /**
   * Disables the confirm button, e.g. until the user has typed a name in the
   * default slot. Cancel and close keep working.
   */
  confirmDisabled?: boolean;
  /** Show a loading spinner on confirm (e.g. while an async action runs). */
  loading?: boolean;
  /** Dialog look, as on GTModal. */
  variant?: ModalVariant;
  /** Enter/exit animation, as on GTModal. */
  transition?: ModalTransition;
  /** Window variant: side of the title bar the close button sits on, as on GTModal. */
  closePosition?: ModalClosePosition;
  /** Window variant: what the close button shows, as on GTModal. */
  closeIcon?: ModalCloseIcon;
  /** Window variant: title alignment in the title bar, as on GTModal. */
  titleAlign?: ModalTitleAlign;
  /** CSS selector of the element inside the dialog to focus on open, as on GTModal. */
  initialFocus?: string;
}
