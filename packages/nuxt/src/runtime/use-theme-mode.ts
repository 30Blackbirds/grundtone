import { useCookie, useRuntimeConfig, useState } from '#app';
import { computed, type Ref, type WritableComputedRef } from 'vue';

import {
  toThemeMode,
  type ThemeModeConfig,
  type ThemeModeSetting,
} from './theme-mode';

const ONE_YEAR = 60 * 60 * 24 * 365;

/** The mode in the cookie. Nothing is written until a value is assigned. */
export function useStoredThemeMode(): WritableComputedRef<ThemeModeSetting> {
  const config = useRuntimeConfig().public.grundtone as {
    themeMode: ThemeModeConfig;
  };
  const { cookieName, default: fallback } = config.themeMode;
  const cookie = useCookie<unknown>(cookieName, {
    maxAge: ONE_YEAR,
    sameSite: 'lax',
  });
  return computed({
    get: () => toThemeMode(cookie.value, fallback),
    set: mode => {
      cookie.value = toThemeMode(mode, fallback);
    },
  });
}

/**
 * The mode the app renders with. It is Nuxt state, so the browser hydrates with
 * the value the server used.
 */
export function useThemeModeState(
  stored: Ref<ThemeModeSetting>,
): Ref<ThemeModeSetting> {
  return useState('grundtone:theme-mode', () => stored.value);
}

/**
 * The person's choice of theme: `'system'`, `'light'` or `'dark'`. Assign to it
 * to change the theme at once and remember the choice in a cookie.
 *
 * @example
 * const mode = useThemeMode();
 * mode.value = 'dark';
 */
export function useThemeMode(): WritableComputedRef<ThemeModeSetting> {
  const stored = useStoredThemeMode();
  const state = useThemeModeState(stored);
  return computed({
    get: () => state.value,
    set: mode => {
      stored.value = mode;
      state.value = stored.value;
    },
  });
}
