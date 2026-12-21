import MyModule from '../../../src/module';

// `/` is rendered per request; `/static` is prerendered, without a cookie.
export default defineNuxtConfig({
  modules: [MyModule],
  grundtone: { themeMode: { cookieName: 'mode', inlineScript: true } },
  nitro: { prerender: { routes: ['/static'] } },
});
