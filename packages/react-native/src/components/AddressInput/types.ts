import type { DawaType, DawaResult } from '../../hooks/useDawaAutocomplete';

export type { DawaType, DawaResult };

export interface AddressInputProps {
  value?: string;
  type?: DawaType;
  label?: string;
  /** Placeholder text. Default 'Enter an address…' */
  placeholder?: string;
  /** Shown when the search finds no address. Default 'No addresses found' */
  noResultsText?: string;
  /** Shown when the address service does not answer. Default 'Addresses cannot be looked up right now' */
  searchErrorText?: string;
  /** Shown while searching */
  loadingText?: string;
  disabled?: boolean;
  minChars?: number;
  debounce?: number;
  onChangeText?: (text: string) => void;
  onSelect?: (result: DawaResult) => void;
  accessibilityLabel?: string;
}
