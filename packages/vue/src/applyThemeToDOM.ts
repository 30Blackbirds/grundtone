/**
 * Apply a Grundtone Theme to the DOM by setting CSS custom properties on :root.
 *
 * This allows runtime theming with createTheme() — overrides the static
 * design-system defaults and enables dynamic light/dark switching.
 */

import type { Theme } from '@grundtone/core';
import {
  defaultBorderWidth,
  HARD_SHADOW_CSS,
  isDefaultHardShadow,
  shadowLayersToCSS,
} from '@grundtone/core';
import { camelToKebab } from '@grundtone/utils';

/**
 * A theme where every group, and every token inside a group, is optional.
 * `shadowDefinitions` keeps whole shadows: a shadow is written as one value.
 */
export interface PartialThemeTokens {
  mode?: Theme['mode'];
  colors?: Partial<Theme['colors']>;
  spacing?: Partial<Theme['spacing']>;
  typography?: {
    fontFamily?: Partial<Theme['typography']['fontFamily']>;
    fontSize?: Partial<Theme['typography']['fontSize']>;
    fontWeight?: Partial<Theme['typography']['fontWeight']>;
    lineHeight?: Partial<Theme['typography']['lineHeight']>;
  };
  radius?: Partial<Theme['radius']>;
  borderWidth?: Partial<NonNullable<Theme['borderWidth']>>;
  shadowDefinitions?: Theme['shadowDefinitions'];
  shadowHard?: Partial<NonNullable<Theme['shadowHard']>>;
  zIndex?: Partial<Theme['zIndex']>;
  transitions?: {
    duration?: Partial<Theme['transitions']['duration']>;
    timing?: Partial<Theme['transitions']['timing']>;
  };
}

/**
 * Apply a Theme object to the DOM as CSS custom properties.
 *
 * Sets color-scheme to match the theme's mode, then overrides all
 * CSS custom properties (--color-*, --space-*, --font-*, etc.).
 *
 * @param theme - Full Theme object from createTheme()
 * @param el - Target element (defaults to document.documentElement)
 */
export function applyThemeToDOM(theme: Theme, el?: HTMLElement): void {
  writeTokens(
    { ...theme, borderWidth: theme.borderWidth ?? defaultBorderWidth },
    el,
    true,
  );
}

/**
 * Apply only the tokens that are present in `tokens` as CSS custom
 * properties. Nothing is defaulted: a variable that is not given is not
 * written, so the app's own mapping for it stays in effect. `color-scheme`
 * is only written when `mode` is given. No-op without a document (SSR).
 *
 * @param tokens - Any subset of a Theme
 * @param el - Target element (defaults to document.documentElement)
 */
export function applyThemeTokens(
  tokens: PartialThemeTokens,
  el?: HTMLElement,
): void {
  writeTokens(tokens, el, false);
}

/** Own entries of an optional group, skipping absent groups and tokens. */
function defined<G extends object>(group: G | undefined) {
  return (Object.entries(group ?? {}) as [string, unknown][]).filter(
    (e): e is [string, NonNullable<G[keyof G]>] => e[1] !== undefined,
  );
}

function writeTokens(
  theme: PartialThemeTokens,
  el: HTMLElement | undefined,
  withShadowNone: boolean,
): void {
  if (typeof document === 'undefined') return;

  const root = el ?? document.documentElement;

  // Set color-scheme so light-dark() CSS fallbacks work correctly
  if (theme.mode) {
    root.style.setProperty(
      'color-scheme',
      theme.mode === 'dark' ? 'dark' : 'light',
    );
  }

  // Colors
  for (const [key, value] of defined(theme.colors)) {
    root.style.setProperty(`--color-${camelToKebab(key)}`, value);
  }

  // Spacing
  for (const [key, value] of defined(theme.spacing)) {
    root.style.setProperty(`--space-${key}`, value);
  }

  // Typography
  for (const [key, value] of defined(theme.typography?.fontFamily)) {
    root.style.setProperty(`--font-family-${key}`, value);
  }
  for (const [key, value] of defined(theme.typography?.fontSize)) {
    root.style.setProperty(`--font-size-${key}`, value);
  }
  for (const [key, value] of defined(theme.typography?.fontWeight)) {
    root.style.setProperty(`--font-weight-${key}`, String(value));
  }
  for (const [key, value] of defined(theme.typography?.lineHeight)) {
    root.style.setProperty(`--line-height-${key}`, String(value));
  }

  // Border radius
  for (const [key, value] of defined(theme.radius)) {
    root.style.setProperty(`--radius-${key}`, value);
  }

  // Border widths
  for (const [key, value] of defined(theme.borderWidth)) {
    root.style.setProperty(`--border-width-${key}`, value);
  }

  // Shadows — convert structured definitions to CSS strings
  // The default hard shadow stays built from --shadow-hard-x/-y/-color, so a
  // theme that sets only the colour restyles it.
  for (const [key, layers] of defined(theme.shadowDefinitions)) {
    root.style.setProperty(
      `--shadow-${key}`,
      key === 'hard' && isDefaultHardShadow(layers)
        ? HARD_SHADOW_CSS
        : shadowLayersToCSS(layers),
    );
  }
  for (const [key, value] of defined(theme.shadowHard)) {
    root.style.setProperty(`--shadow-hard-${key}`, value);
  }
  if (withShadowNone) root.style.setProperty('--shadow-none', 'none');

  // Z-index
  for (const [key, value] of defined(theme.zIndex)) {
    root.style.setProperty(`--z-${camelToKebab(key)}`, String(value));
  }

  // Transitions
  for (const [key, value] of defined(theme.transitions?.duration)) {
    root.style.setProperty(`--duration-${key}`, value);
  }
  for (const [key, value] of defined(theme.transitions?.timing)) {
    root.style.setProperty(`--${camelToKebab(key)}`, value);
  }
}
