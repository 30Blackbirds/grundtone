import { defineNuxtPlugin, useHead } from '#app';
import { watch } from 'vue';

import { applyThemeAttribute, themeAttribute } from './theme-mode';
import { useStoredThemeMode, useThemeModeState } from './use-theme-mode';

// Runs on both sides: the server puts the mode in the HTML, so the first paint
// is right, and the browser keeps `<html>` in step with it afterwards.
export default defineNuxtPlugin(nuxtApp => {
  const stored = useStoredThemeMode();
  const mode = useThemeModeState(stored);

  if (import.meta.server) {
    useHead({
      htmlAttrs: { 'data-theme': () => themeAttribute(mode.value) },
    });
    return;
  }

  // A prerendered or cached page was rendered without this visitor's cookie.
  // The attribute is corrected now; the state waits until hydration is done, as
  // changing it earlier would not match the server's HTML.
  const rendered = mode.value;
  const chosen = stored.value;
  if (chosen !== 'system' || rendered !== 'system') applyThemeAttribute(chosen);
  watch(mode, applyThemeAttribute, { flush: 'sync' });
  if (chosen !== rendered) {
    nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
      // Unless the app has picked a mode itself in the meantime.
      if (mode.value === rendered) mode.value = chosen;
    });
  }
});
