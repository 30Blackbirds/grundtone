import { defineNuxtPlugin, useRuntimeConfig } from '#app';
import { GT_DIALOG_DEFAULTS_KEY, type DialogDefaults } from '@grundtone/vue';

// Runs on the server too, so the first render already has the chosen look.
export default defineNuxtPlugin(nuxtApp => {
  const { dialogDefaults } = useRuntimeConfig().public.grundtone as {
    dialogDefaults?: DialogDefaults;
  };
  if (dialogDefaults) {
    nuxtApp.vueApp.provide(GT_DIALOG_DEFAULTS_KEY, dialogDefaults);
  }
});
