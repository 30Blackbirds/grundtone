import { getClassPrefix } from '@grundtone/core';

/** The toasts on the page: a dialog lets Tab go through them too. */
export function toastElements(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>(
      `.${getClassPrefix()}-toast-container`,
    ),
  );
}
