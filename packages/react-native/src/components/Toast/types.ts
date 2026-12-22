export type ToastVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

export interface ToastProps {
  variant?: ToastVariant;
  message: string;
  description?: string;
  duration?: number;
  dismissible?: boolean;
  /** Accessible name of the close button */
  closeLabel?: string;
  onDismiss?: () => void;
}
