import type { Align } from './types';
import type { EmailTheme } from '../theme';
import { attrs, section } from '../internal';

const INHERIT =
  'margin:0;font-family:inherit;font-size:inherit;font-weight:inherit;line-height:inherit;color:inherit;';

export interface HeadingOpts {
  /** Heading content. May contain `{{placeholders}}` and inline markup. */
  text: string;
  /** 1 → display heading (h1 type style), 2 → section heading (h2). */
  level?: 1 | 2;
  align?: Align;
}

/**
 * A themed heading using the `h1`/`h2` named type styles from the head. It is a
 * real `<h1>` or `<h2>`, so a screen reader can jump to it. The element takes
 * its look from the text around it, and has no margin of its own.
 */
export function heading(_theme: EmailTheme, opts: HeadingOpts): string {
  const tag = opts.level === 2 ? 'h2' : 'h1';
  return section(
    `<mj-text ${attrs({ 'mj-class': tag, align: opts.align, 'css-class': 'gt-heading' })}><${tag} style="${INHERIT}">${opts.text}</${tag}></mj-text>`,
  );
}

export interface TextOpts {
  /** Paragraph content. May contain `{{placeholders}}` and inline markup. */
  text: string;
  align?: Align;
  /** `base` body copy (default), `lead` for intros, `small` for fine print. */
  size?: 'base' | 'lead' | 'small';
  /** Render in the secondary text colour. */
  muted?: boolean;
}

/** A themed paragraph of body copy. */
export function text(theme: EmailTheme, opts: TextOpts): string {
  const mjClass =
    opts.size === 'lead' ? 'lead' : opts.size === 'small' ? 'small' : undefined;
  const color = opts.muted ? theme.colors.textSecondary : undefined;
  // `lead` and `small` have the secondary colour too.
  const cssClass = opts.muted || mjClass ? 'gt-muted' : 'gt-text';
  return section(
    `<mj-text ${attrs({ 'mj-class': mjClass, align: opts.align, color, 'css-class': cssClass })}>${opts.text}</mj-text>`,
  );
}
