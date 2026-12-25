import { provide } from 'vue';
import type { InjectionKey } from 'vue';
import type { ModalProps } from './types';

/** Look and close label shared by every dialog. A prop on the dialog itself wins. */
export type DialogDefaults = Pick<
  ModalProps,
  | 'variant'
  | 'transition'
  | 'closePosition'
  | 'closeIcon'
  | 'titleAlign'
  | 'closeLabel'
>;

/**
 * Injection key for the dialog defaults. For a whole app:
 * `app.provide(GT_DIALOG_DEFAULTS_KEY, { variant: 'window' })`.
 */
export const GT_DIALOG_DEFAULTS_KEY: InjectionKey<DialogDefaults> =
  Symbol('gt-dialog-defaults');

/**
 * Set the defaults of every GTModal, GTConfirmDialog and GTCommandPalette
 * below the calling component. Call it in setup. Replaces the defaults of an outer provider.
 *
 * @param defaults - The values to use when a dialog does not set the prop. Pass
 *   a `reactive()` object to change it later.
 *
 * @example
 * ```ts
 * provideDialogDefaults({ variant: 'window', closeLabel: 'Luk' });
 * ```
 */
export function provideDialogDefaults(defaults: DialogDefaults): void {
  provide(GT_DIALOG_DEFAULTS_KEY, defaults);
}
