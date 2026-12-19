import { defineNuxtPlugin, useRuntimeConfig } from '#app';
import { applyThemeToDOM, getSystemThemeMode } from '@grundtone/vue';
import type { Theme } from '@grundtone/core';

// Registered with `mode: 'client'` by the module: applyThemeToDOM and
// getSystemThemeMode need the DOM, so this never runs on the server.
export default defineNuxtPlugin(_nuxtApp => {
  const config = useRuntimeConfig().public.grundtone as {
    theme?: { light?: Theme; dark?: Theme };
  };
  const light = config?.theme?.light;
  const dark = config?.theme?.dark;

  if (!light || !dark) return;

  const apply = () => {
    applyThemeToDOM(getSystemThemeMode() === 'dark' ? dark : light);
  };

  apply();

  // Follow system theme changes
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', apply);
});
