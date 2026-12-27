import { computed, ref, type Ref } from 'vue';
import type { ValidationResult, Validator } from '@grundtone/utils';

export interface UseValidationOptions {
  validators?: Validator[];
  validateOn?: 'input' | 'blur' | 'submit';
}

/**
 * The validation state that useField and useDateField share. Internal: not
 * exported from the package.
 */
export function useValidation(
  value: Readonly<Ref<string>>,
  { validators = [], validateOn = 'blur' }: UseValidationOptions,
) {
  const touched = ref(false);
  const message = ref<string | undefined>(undefined);

  /** Stops at the first validator that fails. */
  function validate(): ValidationResult {
    for (const validator of validators) {
      const result = validator(value.value);
      if (!result.isValid) {
        message.value = result.message;
        return result;
      }
    }
    message.value = undefined;
    return { isValid: true };
  }

  /** Validates when `event` is the one the field validates on. */
  function validateAfter(event: 'input' | 'blur') {
    if (validateOn !== event) return;
    touched.value = true;
    validate();
  }

  function resetValidation() {
    touched.value = false;
    message.value = undefined;
  }

  return {
    touched,
    errorText: computed(() => (touched.value ? message.value : undefined)),
    isValid: computed(() => message.value === undefined),
    validate,
    validateAfter,
    resetValidation,
  };
}
