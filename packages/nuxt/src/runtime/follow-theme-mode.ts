import { applyThemeToDOM, getSystemThemeMode } from '@grundtone/vue';
import type { Theme } from '@grundtone/core';
import { watch, type Ref } from 'vue';

import type { ThemeModeSetting } from './theme-mode';

export interface ThemePair {
  light?: Theme;
  dark?: Theme;
}

/**
 * Apply the light or dark theme for the chosen mode and keep following it; in
 * `system` that is the system colour scheme. Browser only: needs document and
 * matchMedia, so the plugin calling it is registered with `mode: 'client'`.
 * Does nothing unless both themes are configured.
 *
 * @param theme - The configured pair
 * @param mode - The mode to follow
 * @param initial - Mode for the first run, when `mode` is not up to date yet
 */
export function followThemeMode(
  theme: ThemePair | undefined,
  mode: Ref<ThemeModeSetting>,
  initial: ThemeModeSetting = mode.value,
): void {
  const light = theme?.light;
  const dark = theme?.dark;
  if (!light || !dark) return;

  let current = initial;
  const apply = () => {
    const resolved = current === 'system' ? getSystemThemeMode() : current;
    applyThemeToDOM(resolved === 'dark' ? dark : light);
  };

  apply();

  watch(mode, now => {
    current = now;
    apply();
  });
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', apply);
}
