import { applyThemeToDOM, getSystemThemeMode } from '@grundtone/vue';
import type { Theme } from '@grundtone/core';

export interface ThemePair {
  light?: Theme;
  dark?: Theme;
}

/**
 * Apply the light or dark theme for the system colour scheme and keep
 * following it. Browser only: needs document and matchMedia, so the plugin
 * calling it is registered with `mode: 'client'`. Does nothing unless both
 * themes are configured.
 */
export function followSystemTheme(theme: ThemePair | undefined): void {
  const light = theme?.light;
  const dark = theme?.dark;
  if (!light || !dark) return;

  const apply = () => {
    applyThemeToDOM(getSystemThemeMode() === 'dark' ? dark : light);
  };

  apply();

  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', apply);
}
