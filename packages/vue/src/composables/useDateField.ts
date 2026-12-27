import { ref, computed } from 'vue';
import type { ComputedRef, Ref } from 'vue';
import { toIsoDate } from '@grundtone/utils';
import type { Validator } from '@grundtone/utils';
import type { DateInputValue } from '../atoms/DateInput/types';
import type { UseFieldReturn } from './useField';
import { useValidation } from './useValidation';

export interface UseDateFieldOptions {
  validators?: Validator[];
  validateOn?: 'input' | 'blur' | 'submit';
  initialValue?: DateInputValue;
}

export interface UseDateFieldReturn extends UseFieldReturn {
  /** The reactive DateInputValue — bind with v-model on GTDateInput */
  dateValue: Ref<DateInputValue>;
  /** 'YYYY-MM-DD' for a valid date, otherwise null */
  isoValue: ComputedRef<string | null>;
}

const emptyDate: DateInputValue = { day: '', month: '', year: '' };

/**
 * Reactive date field state with validation for use with GTDateInput.
 *
 * Wraps useField semantics but holds a DateInputValue internally.
 * The string `value` is derived as "DD-MM-YYYY" for validator compatibility.
 * Returns UseFieldReturn so it works with useFormValidation.
 *
 * @example
 * import { useDateField } from '@grundtone/vue';
 * import { required, date, datePast } from '@grundtone/vue';
 *
 * const birthDate = useDateField({
 *   validators: [required('Date is required'), date(), datePast()],
 *   validateOn: 'blur',
 * });
 *
 * <GTDateInput
 *   v-model="birthDate.dateValue.value"
 *   :error-text="birthDate.errorText.value"
 *   v-bind="birthDate.handlers"
 * />
 */
export function useDateField(
  options: UseDateFieldOptions = {},
): UseDateFieldReturn {
  const { initialValue = { ...emptyDate } } = options;

  const dateValue = ref<DateInputValue>({ ...initialValue });

  // Derived string for validators: "DD-MM-YYYY" or "" if all empty
  const value = computed({
    get: () => {
      const { day, month, year } = dateValue.value;
      if (!day && !month && !year) return '';
      return `${day}-${month}-${year}`;
    },
    set: (v: string) => {
      if (v === '') {
        dateValue.value = { ...emptyDate };
        return;
      }
      const [day = '', month = '', year = ''] = v.split('-');
      dateValue.value = { day, month, year };
    },
  });

  const isoValue = computed(() => toIsoDate(dateValue.value));

  const {
    touched,
    errorText,
    isValid,
    validate,
    validateAfter,
    resetValidation,
  } = useValidation(value, options);

  function reset() {
    dateValue.value = { ...initialValue };
    resetValidation();
  }

  const handlers = {
    'onUpdate:modelValue': (v: string | DateInputValue) => {
      if (typeof v === 'object') {
        dateValue.value = { ...v };
      } else {
        value.value = v;
      }
      validateAfter('input');
    },
    onBlur: () => validateAfter('blur'),
  };

  return {
    dateValue,
    isoValue,
    value: value as Ref<string>,
    errorText,
    touched,
    isValid,
    validate,
    reset,
    handlers: handlers as UseFieldReturn['handlers'],
  };
}
