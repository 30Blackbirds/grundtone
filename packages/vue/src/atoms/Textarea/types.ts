import type { AutocompleteSuggestion } from '../Autocomplete/types';

export interface TextareaProps {
  /** Bound value (v-model) */
  modelValue?: string;
  /** Size preset, as GTInput. Default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Visible label above textarea */
  label?: string;
  /** Help text between label and textarea */
  helpText?: string;
  /** Error message (replaces helpText) */
  errorText?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Required field */
  required?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Readonly state */
  readonly?: boolean;
  /** Number of visible rows */
  rows?: number;
  /** Maximum character count (shows counter) */
  maxChars?: number;
  /** Counter text; receives the characters left and `maxChars`. Default '{n} characters remaining' ('1 character remaining') */
  counterText?: (remaining: number, max: number) => string;
  /** Counter text over the limit; receives the characters too many and `maxChars`. Default '{n} characters over the limit' ('1 character over the limit') */
  overLimitText?: (over: number, max: number) => string;
  /** HTML name attribute */
  name?: string;
  /** HTML id (auto-generated if not provided) */
  id?: string;
  /** Full-width textarea */
  block?: boolean;
  /** What can be put into the text: typing `trigger` opens them as a list. The words of a label are searched */
  suggestions?: AutocompleteSuggestion[];
  /** What opens the list of suggestions, and stands before the one chosen. Default '@' */
  trigger?: string;
  /** Accessible name of the list of suggestions. Default 'Suggestions' */
  suggestionsLabel?: string;
}
