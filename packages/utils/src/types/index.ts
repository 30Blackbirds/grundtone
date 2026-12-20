export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

export type Validator = (value: string) => ValidationResult;

export type Currency = 'DKK' | 'EUR' | 'USD';
export type DateFormat = 'short' | 'medium' | 'long';

/**
 * Day, month and year as entered in a date input (strings, as typed).
 * Structurally identical to `DateInputValue` in `@grundtone/vue`.
 */
export interface DateParts {
  day: string;
  month: string;
  year: string;
}
