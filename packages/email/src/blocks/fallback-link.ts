import type { Align } from './types';
import type { EmailTheme } from '../theme';
import { attrs, section } from '../internal';

export interface FallbackLinkOpts {
  /** The words before the link, e.g. "Does the button not work? Open this link:". */
  text: string;
  /** Destination URL. Typically the same placeholder as the button. */
  href: string;
  /** What the link shows. Defaults to `href`, which may break anywhere. */
  label?: string;
  align?: Align;
  /**
   * `card` (default) for the card, `footer` for below it: centred on the body
   * background, in the colour of the text there.
   */
  placement?: 'card' | 'footer';
}

/**
 * The line for someone whose button does not work: small, with the address in
 * full. The link has the colour of the text and is underlined.
 */
export function fallbackLink(
  theme: EmailTheme,
  opts: FallbackLinkOpts,
): string {
  const { colors, spacing, layout } = theme;
  const below = opts.placement === 'footer';
  const color = below ? (layout.bodyText ?? colors.text) : colors.textSecondary;
  const textAttrs = attrs({
    'mj-class': 'small',
    align: opts.align ?? (below ? 'center' : undefined),
    color,
    padding: below ? '0' : undefined,
    'css-class': below ? 'gt-fallback-link-footer' : 'gt-fallback-link',
  });
  return section(
    `<mj-text ${textAttrs}>${opts.text}<br /><a href="${opts.href}" style="color:${color};text-decoration:underline;word-break:break-all;">${opts.label ?? opts.href}</a></mj-text>`,
    below
      ? { section: `padding="${spacing.lg} ${spacing.xl} 0 ${spacing.xl}"` }
      : {},
  );
}
