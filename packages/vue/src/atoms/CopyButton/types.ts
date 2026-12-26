import type { ButtonSize, ButtonVariant } from '../Button/types';

export interface CopyButtonProps {
  /** The text to copy. */
  value: string;
  /** Visible text of the button. Default 'Copy' */
  copyText?: string;
  /** Text for two seconds after a copy. Default 'Copied' */
  copiedText?: string;
  /** Text for two seconds when the browser refuses. Default 'Could not copy' */
  failedText?: string;
  /** Style of the button, as on GTButton. Default 'outlined' */
  variant?: ButtonVariant;
  /** Size of the button, as on GTButton. Default 'md' */
  size?: ButtonSize;
}
