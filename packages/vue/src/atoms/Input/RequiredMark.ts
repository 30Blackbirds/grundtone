import { h, type FunctionalComponent } from 'vue';
import { getClassPrefix } from '@grundtone/core';

/**
 * The star after the label of a required field. Not exported: a field of your
 * own uses the class. The style draws the star, so the text of the label is the
 * label alone, and tools that look a field up by it find it. Write it right
 * after the label, without a space. Hidden from screen readers: they read
 * `required` from the control itself.
 */
export const RequiredMark: FunctionalComponent = () =>
  h('span', {
    class: `${getClassPrefix()}-input-label__required`,
    'aria-hidden': 'true',
  });
