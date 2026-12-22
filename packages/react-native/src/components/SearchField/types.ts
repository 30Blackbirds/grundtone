export interface SearchFieldProps {
  value?: string;
  placeholder?: string;
  /** Accessible name of the search button */
  buttonLabel?: string;
  disabled?: boolean;
  onChangeText?: (text: string) => void;
  onSubmit?: (query: string) => void;
  accessibilityLabel?: string;
}
