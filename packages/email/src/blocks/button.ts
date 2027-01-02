import type { Align } from './types';
import type { EmailTheme } from '../theme';
import { attrs, section } from '../internal';

export interface ButtonOpts {
  /** Button label. May contain `{{placeholders}}`. */
  label: string;
  /** Destination URL. Typically a `{{actionUrl}}` placeholder. */
  href: string;
  align?: Align;
  /** `primary` (filled, default) or `secondary` (outlined). */
  variant?: 'primary' | 'secondary';
  /** As wide as the card. All of it is the link. */
  fullWidth?: boolean;
}

/** A themed, bulletproof call-to-action button. */
export function button(theme: EmailTheme, opts: ButtonOpts): string {
  const { colors } = theme;
  const variantAttrs =
    opts.variant === 'secondary'
      ? {
          'background-color': colors.surface,
          color: colors.primary,
          border: `1px solid ${colors.border}`,
          'css-class': 'gt-button-secondary',
        }
      : { border: theme.buttonBorder, 'css-class': 'gt-button' };
  const width = opts.fullWidth ? '100%' : undefined;
  const btn = attrs({
    href: opts.href,
    align: opts.align,
    width,
    ...variantAttrs,
    'css-class': `${variantAttrs['css-class']}${width ? ' gt-button-full' : ''}`,
  });
  return section(`<mj-button ${btn}>${opts.label}</mj-button>`);
}
