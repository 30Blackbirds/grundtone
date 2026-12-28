export interface CheckboxProps {
  /** Bound value (v-model) */
  modelValue?: boolean;
  /** Label text */
  label?: string;
  /** Help text */
  helpText?: string;
  /** Error message; shown instead of the help text */
  errorText?: string;
  /** Must be checked before the form can be sent */
  required?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** HTML name attribute */
  name?: string;
  /** HTML id (auto-generated if not provided) */
  id?: string;
}
