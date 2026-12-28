import { h, type FunctionalComponent } from 'vue';
import { getClassPrefix } from '@grundtone/core';

/**
 * The star after the label of a required field. Not exported. Hidden from
 * screen readers: they read `required` from the control itself.
 */
export const RequiredMark: FunctionalComponent = () =>
  h(
    'span',
    {
      class: `${getClassPrefix()}-input-label__required`,
      'aria-hidden': 'true',
    },
    '*',
  );
