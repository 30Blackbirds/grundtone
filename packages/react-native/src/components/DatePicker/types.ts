export interface DatePickerProps {
  value?: string; // ISO YYYY-MM-DD
  label?: string;
  helpText?: string;
  errorText?: string;
  /** Placeholder text. Default 'DD/MM/YYYY' */
  placeholder?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  /** Language of month and weekday names. Default 'en' */
  locale?: string;
  /** Accessible names of the month buttons. Default 'Previous month' */
  previousMonthLabel?: string;
  /** Built-in text. Default 'Next month' */
  nextMonthLabel?: string;
  onValueChange?: (iso: string) => void;
}
