import { h, type FunctionalComponent } from 'vue';
import { getClassPrefix } from '@grundtone/core';

interface Messages {
  helpText?: string;
  errorText?: string;
}

/** Id for the message of a field, for `aria-describedby`; none without a message. */
export const fieldMessageId = (messages: Messages, id: string) =>
  messages.errorText || messages.helpText ? `${id}-desc` : undefined;

/**
 * The line that helps with a field, or says what is wrong: the error replaces
 * the help. Not exported: a field of your own uses the classes.
 */
export const FieldMessage: FunctionalComponent<
  Messages & {
    id?: string;
    /** Default `gt-input-hint` */
    helpClass?: string;
    /** Default `gt-input-error` */
    errorClass?: string;
  }
> = ({ id, helpText, errorText, helpClass, errorClass }) => {
  const input = `${getClassPrefix()}-input`;
  // The keys make the error an element of its own: screen readers read an alert
  // when it is added, and may not when a line that was there becomes one.
  if (errorText) {
    return h(
      'p',
      {
        key: 'error',
        id,
        class: errorClass ?? `${input}-error`,
        role: 'alert',
      },
      errorText,
    );
  }
  if (!helpText) return null;
  return h(
    'p',
    { key: 'help', id, class: helpClass ?? `${input}-hint` },
    helpText,
  );
};
FieldMessage.props = ['id', 'helpText', 'errorText', 'helpClass', 'errorClass'];
