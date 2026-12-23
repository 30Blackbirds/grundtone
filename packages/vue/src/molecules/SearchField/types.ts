export interface SearchSuggestion {
  /** Value submitted when selected */
  value: string;
  /** Display label */
  label: string;
}

export interface SearchFieldProps {
  /** Search query (v-model) */
  modelValue?: string;
  /** Placeholder text. Default 'Search…' */
  placeholder?: string;
  /** Accessible label (visually hidden). Default 'Search' */
  label?: string;
  /** Submit button label. Default 'Search' */
  buttonLabel?: string;
  /** Size preset; `sm` matches the small inputs (toolbars, table filters) */
  size?: 'sm' | 'md' | 'lg';
  /** Disabled state */
  disabled?: boolean;
  /** HTML id */
  id?: string;
  /** Autocomplete suggestions (optional) */
  suggestions?: SearchSuggestion[];
  /** Loading state for suggestions */
  loading?: boolean;
  /** Minimum characters before showing suggestions */
  minChars?: number;
  /** Text when no suggestions match. Default 'No results' */
  noResultsText?: string;
  /**
   * Wait this many milliseconds after the last keystroke before emitting
   * `update:modelValue`. 0 (default) emits on every keystroke. Submitting
   * (Enter, the button, a suggestion) and clearing the field emit at once.
   */
  debounce?: number;
}
