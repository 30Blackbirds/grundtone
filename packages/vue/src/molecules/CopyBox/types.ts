import type { ButtonVariant } from '../../atoms/Button/types';

export interface CopyBoxProps {
  /** The text to show and copy. Long values wrap. */
  value: string;
  /** Says what the value is. Also describes the button to screen readers. */
  heading?: string;
  /** A line below the value, e.g. where to keep it. */
  hint?: string;
  /** Visible text of the button. Default 'Copy' */
  copyText?: string;
  /** Button text for two seconds after a copy. Default 'Copied' */
  copiedText?: string;
  /** Button text for two seconds when the browser refuses. Default 'Could not copy' */
  failedText?: string;
  /**
   * What to do when the browser refuses. The value is selected at the same
   * time. Default 'The text is selected. Copy it from there.'
   */
  failedHint?: string;
  /** Style of the button, as on GTButton. Default 'primary' */
  variant?: ButtonVariant;
}
