export interface OtpInputProps {
  /** Combined OTP value (v-model) */
  modelValue?: string;
  /** Size preset, as GTInput. Default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Number of digits */
  length?: number;
  /** Visible label */
  label?: string;
  /** Help text */
  helpText?: string;
  /** Error message */
  errorText?: string;
  /** Accessible name of one box. Default 'Digit {position} of {length}' */
  digitLabel?: (position: number, length: number) => string;
  /** Name in a form; the whole code is sent under it */
  name?: string;
  /** Every box must be filled before the form can be sent */
  required?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** HTML id prefix */
  id?: string;
}
