export interface DatePickerProps {
  /** Selected date in ISO format YYYY-MM-DD (v-model) */
  modelValue?: string;
  /** Size preset, as GTInput. Default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Visible label */
  label?: string;
  /** Help text */
  helpText?: string;
  /** Error message */
  errorText?: string;
  /** Placeholder text. Default 'DD/MM/YYYY' */
  placeholder?: string;
  /** Display format for the selected date */
  format?: string;
  /** Earliest selectable date (ISO) */
  min?: string;
  /** Latest selectable date (ISO) */
  max?: string;
  /** Calendar opens showing this month (ISO) */
  initialDate?: string;
  /** Name in a form; the ISO date is sent under it, whatever `format` shows */
  name?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  /** Locale for month/weekday names. Default 'en' */
  locale?: string;
  /** HTML id */
  id?: string;
  /** Accessible label for the previous-month button. Default 'Previous month' */
  previousMonthLabel?: string;
  /** Accessible label for the next-month button. Default 'Next month' */
  nextMonthLabel?: string;
  /** Accessible label for the calendar toggle while the calendar is closed. Default 'Open calendar' */
  openCalendarLabel?: string;
  /** Accessible label for the calendar toggle while the calendar is open. Default 'Close calendar' */
  closeCalendarLabel?: string;
}
