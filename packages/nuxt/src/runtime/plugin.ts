import { defineNuxtPlugin, useRuntimeConfig } from '#app';

import { followThemeMode, type ThemePair } from './follow-theme-mode';
import { useStoredThemeMode, useThemeModeState } from './use-theme-mode';

// Registered with `mode: 'client'` by the module: applying the theme needs the
// DOM, so this never runs on the server.
export default defineNuxtPlugin(_nuxtApp => {
  const config = useRuntimeConfig().public.grundtone as {
    theme?: ThemePair;
  };
  const stored = useStoredThemeMode();
  followThemeMode(config?.theme, useThemeModeState(stored), stored.value);
});
