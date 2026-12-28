import type {
  DawaType,
  DawaResult,
} from '../../composables/useDawaAutocomplete';

export type { DawaType, DawaResult };

export type AddressInputSize = 'sm' | 'md' | 'lg';

export interface AddressInputProps {
  /** Bound value (v-model) — the text in the input */
  modelValue?: string;
  /** DAWA address type to search for */
  type?: DawaType;
  /** Size preset */
  size?: AddressInputSize;
  /** Visible label */
  label?: string;
  /** Help text */
  helpText?: string;
  /** Error message */
  errorText?: string;
  /** Placeholder. Default 'Enter an address…' */
  placeholder?: string;
  /** Text when no address matches. Default 'No addresses found' */
  noResultsText?: string;
  /** Text when the address service does not answer. Default 'Addresses cannot be looked up right now' */
  searchErrorText?: string;
  /** Name in a form; the text in the input is sent under it */
  name?: string;
  /** Required field */
  required?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Minimum characters before searching */
  minChars?: number;
  /** Debounce delay in ms */
  debounce?: number;
}
