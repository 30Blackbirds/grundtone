import { defineNuxtPlugin, useRuntimeConfig } from '#app';

import { followSystemTheme, type ThemePair } from './follow-system-theme';

// Registered with `mode: 'client'` by the module: applying the theme needs the
// DOM, so this never runs on the server.
export default defineNuxtPlugin(_nuxtApp => {
  const config = useRuntimeConfig().public.grundtone as {
    theme?: ThemePair;
  };
  followSystemTheme(config?.theme);
});
