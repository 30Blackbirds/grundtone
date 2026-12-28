export type { ToggleSize } from '@grundtone/core';
import type { ToggleSize } from '@grundtone/core';

export interface ToggleProps {
  /** Bound value (v-model) */
  modelValue?: boolean;
  /** Visible label — placed to the left of the toggle */
  label?: string;
  /** Size preset */
  size?: ToggleSize;
  /** Help text under the switch */
  helpText?: string;
  /** Error message; shown instead of the help text */
  errorText?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Name in a form; `on` is sent under it while the switch is on */
  name?: string;
  /** HTML id (auto-generated if not provided) */
  id?: string;
}
