export interface TagProps {
  label: string;
  value?: string;
  selected?: boolean;
  dismissible?: boolean;
  /** Accessible name of the remove button, from the tag's label. Default 'Remove {label}' */
  removeLabel?: (label: string) => string;
  disabled?: boolean;
  size?: 'sm' | 'md';
  onPress?: (value?: string) => void;
  onDismiss?: (value?: string) => void;
}
