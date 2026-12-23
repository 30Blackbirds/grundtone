export interface SearchFieldProps {
  value?: string;
  /** Placeholder text. Default 'Search…' */
  placeholder?: string;
  /** Accessible name of the search button. Default 'Search' */
  buttonLabel?: string;
  disabled?: boolean;
  onChangeText?: (text: string) => void;
  onSubmit?: (query: string) => void;
  /** Name read by screen readers. Default 'Search' */
  accessibilityLabel?: string;
}
