import { ref } from 'vue';
import type { Ref, ComputedRef } from 'vue';
import type { ValidationResult, Validator } from '@grundtone/utils';
import { useValidation } from './useValidation';

export interface UseFieldOptions {
  validators?: Validator[];
  validateOn?: 'input' | 'blur' | 'submit';
  initialValue?: string;
}

export interface UseFieldReturn {
  value: Ref<string>;
  errorText: ComputedRef<string | undefined>;
  touched: Ref<boolean>;
  isValid: ComputedRef<boolean>;
  validate: () => ValidationResult;
  reset: () => void;
  handlers: {
    'onUpdate:modelValue': (v: string) => void;
    onBlur: () => void;
  };
}

/**
 * Reactive field state with validation for use with GTInput.
 *
 * @example
 * import { useField } from '@grundtone/vue';
 * import { required, email } from '@grundtone/utils';
 *
 * const field = useField({
 *   validators: [required(), email()],
 *   validateOn: 'blur',
 * });
 *
 * <GTInput
 *   v-model="field.value.value"
 *   :error-text="field.errorText.value"
 *   v-bind="field.handlers"
 * />
 */
export function useField(options: UseFieldOptions = {}): UseFieldReturn {
  const { initialValue = '' } = options;

  const value = ref(initialValue);
  const {
    touched,
    errorText,
    isValid,
    validate,
    validateAfter,
    resetValidation,
  } = useValidation(value, options);

  function reset() {
    value.value = initialValue;
    resetValidation();
  }

  const handlers = {
    'onUpdate:modelValue': (v: string) => {
      value.value = v;
      validateAfter('input');
    },
    onBlur: () => validateAfter('blur'),
  };

  return {
    value,
    errorText,
    touched,
    isValid,
    validate,
    reset,
    handlers,
  };
}
