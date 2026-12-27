import type { AutocompleteSuggestion } from '../../atoms/Autocomplete/types';
import type { TagShape } from '../../atoms/Tag/types';

export type TagInputSize = 'sm' | 'md' | 'lg';

export interface TagInputProps {
  /** The values (v-model), in the order they were added */
  modelValue?: string[];
  /**
   * What is in the field and not a value yet (v-model:text): still being typed,
   * or refused by `validate` or `max`. Do not save while it is not empty
   */
  text?: string;
  /**
   * Checks one value before it is added. Return the error text for a value that
   * is wrong; it then stays in the field. Return nothing for one that is right.
   */
  validate?: (value: string) => string | undefined;
  /** The most values the field takes */
  max?: number;
  /** What separates values in typed and pasted text. Default comma, semicolon, tab and new line */
  separator?: RegExp;
  /** Suggestions while typing. Other values are still accepted */
  suggestions?: AutocompleteSuggestion[];
  /** Visible label */
  label?: string;
  /** Help text below the label */
  helpText?: string;
  /** Error message; shown instead of the field's own */
  errorText?: string;
  /** Placeholder while there are no values */
  placeholder?: string;
  /** At least one value is required */
  required?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Size preset, as GTInput */
  size?: TagInputSize;
  /** Corner shape of the tags, as GTTag */
  shape?: TagShape;
  /** Name in a form; each value is sent under it */
  name?: string;
  /** HTML id of the input */
  id?: string;
  /** Accessible label of a value's remove button. Default 'Remove {value}' */
  removeLabel?: (value: string) => string;
  /** Said to screen readers when values are added. Default 'Added {values}' */
  addedText?: (values: string[]) => string;
  /** Said to screen readers when a value is removed. Default 'Removed {value}' */
  removedText?: (value: string) => string;
  /** Said to screen readers when a value is there already. Default '{value} is already added' */
  duplicateText?: (value: string) => string;
  /** Error when there is no room for more. Default 'At most {max}' */
  maxText?: (max: number) => string;
}
