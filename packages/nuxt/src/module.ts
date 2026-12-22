import { createRequire } from 'node:module';
import { dirname } from 'node:path';

import {
  defineNuxtModule,
  addComponent,
  addImports,
  addPlugin,
  createResolver,
} from '@nuxt/kit';
import type { NuxtModule } from '@nuxt/schema';
import type { Theme } from '@grundtone/core';
import type { DialogDefaults } from '@grundtone/vue';

import { composeAdditionalData } from './scss-options';
import { themeModeScript, type ThemeModeConfig } from './runtime/theme-mode';
import {
  COMPONENT_NAMES,
  COMPOSABLE_NAMES,
  VALUE_NAMES,
} from './registrations';

// Module options TypeScript interface definition
export interface ModuleOptions {
  /**
   * Theme configuration – REQUIRED. Configure your brand colors.
   * Use createTheme() from @grundtone/core to customize.
   *
   * @example
   * theme: createTheme({ light: { colors: { primary: '#your-brand' } } })
   */
  theme?: {
    light?: Theme;
    dark?: Theme;
  };

  /**
   * Whether to automatically import components
   * @default true
   */
  components?: boolean;

  /**
   * Whether to automatically import composables
   * @default true
   */
  composables?: boolean;

  /**
   * Prefix for component names
   * @default 'GT'
   */
  prefix?: string;

  /**
   * Default look of every GTModal, GTConfirmDialog and GTCommandPalette. Props
   * on a dialog win.
   *
   * @example
   * dialogDefaults: { variant: 'window', closePosition: 'start' }
   */
  dialogDefaults?: DialogDefaults;

  /**
   * The light, dark or system choice behind `useThemeMode()`. The choice is
   * kept in a cookie, so the server renders the right theme at once.
   *
   * @example
   * themeMode: { default: 'dark', cookieName: 'theme' }
   */
  themeMode?: Partial<ThemeModeConfig> & {
    /**
     * Add a small inline script to `<head>` that applies the cookie before the
     * first paint. For prerendered, cached or client-only pages: they are
     * rendered without the visitor's cookie. Needs a CSP that allows it.
     * @default false
     */
    inlineScript?: boolean;
  };
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@grundtone/nuxt',
    configKey: 'grundtone',
    compatibility: {
      nuxt: '>=3.0.0',
    },
  },
  // Default configuration options of the Nuxt module
  defaults: {
    components: true,
    composables: true,
    prefix: 'GT',
    themeMode: {
      cookieName: 'grundtone-theme-mode',
      default: 'system',
      inlineScript: false,
    },
  },
  setup(options, nuxt) {
    const resolver = createResolver(import.meta.url);

    // Inject design-system CSS (custom properties) via @grundtone/vue subpath
    nuxt.options.css.push(resolver.resolve('../../vue/dist/index.css'));

    // Self-hosted IBM Plex @font-face. A separate file, so the app's bundler
    // emits the woff2 files as cacheable assets; inside a library CSS bundle
    // they were inlined as base64 (grundtone#205).
    nuxt.options.css.push(
      createRequire(import.meta.url).resolve(
        '@grundtone/design-system/fonts.css',
      ),
    );

    // Wire the SCSS token namespace so a consumer's own styles can call
    // tokens.space(), tokens.color() and friends without configuring anything.
    //
    // 🔴 Measured 2026-08-20: without this, any app whose styles use the token
    // functions fails to BUILD — `[sass] There is no module with the namespace
    // "tokens"`, 25 errors in the playground alone. The published 2.23.x module
    // does this; develop's did not, and both apps in this repo carried their
    // own copy of the workaround in nuxt.config. A workaround duplicated in two
    // places is evidence of an unnamed defect upstream — nobody reported it,
    // because a workaround that works does not feel like a bug.
    //
    // The path is resolved from the package rather than passed as a bare
    // specifier: sass resolves bare specifiers only through an importer, and an
    // absolute path works in every consumer layout.
    // Resolved through the package's OWN public entry point rather than its
    // package.json: develop's export map deliberately no longer exposes
    // ./package.json, and reaching around a package's exports to find its
    // files is how tooling breaks on the next release.
    const require_ = createRequire(import.meta.url);
    const libScss = require_.resolve('@grundtone/design-system/scss/lib');
    const dsSrc = dirname(libScss);
    const tokenImport = `@use "${libScss}" as tokens;`;

    nuxt.options.vite = nuxt.options.vite ?? {};
    nuxt.options.vite.css = nuxt.options.vite.css ?? {};
    nuxt.options.vite.css.preprocessorOptions =
      nuxt.options.vite.css.preprocessorOptions ?? {};
    const scssOptions = nuxt.options.vite.css.preprocessorOptions.scss ?? {};
    const existing = scssOptions.additionalData;

    nuxt.options.vite.css.preprocessorOptions.scss = {
      ...scssOptions,
      additionalData: composeAdditionalData(tokenImport, existing),
      includePaths: [...(scssOptions.includePaths ?? []), dsSrc],
      silenceDeprecations: [
        ...(scssOptions.silenceDeprecations ?? []),
        'if-function',
      ],
    };

    // NOT ported from the published module, deliberately — measured, not assumed:
    //   · vite.ssr.noExternal — the published build ships per-component CSS
    //     files, which SSR only processes when the package is not externalised.
    //     develop ships one bundle imported from the package entry, which Vite
    //     handles either way. Measured: SSR output carries the component CSS
    //     without it. Re-adding it would solve a problem this build does not
    //     have.
    //   · a written theme.css in a cache dir — develop emits the theme through
    //     the CSS bundle instead. Measured in the playground's SSR output:
    //     --color-primary carries the configured brand colour.

    // 🔴 EVERYTHING COMES FROM THE PACKAGE ENTRY, never from ../../vue/src.
    // See registrations.ts: src is not published, and a second copy of a
    // composable would give the app its own toast state. The names are the
    // ones the entry exports, and registrations.test.ts fails if they drift.
    //
    // `prefix` still applies: a component is registered under
    // `<prefix><BaseName>`, so the default prefix keeps today's `GT*` names.
    if (options.components) {
      const prefix = options.prefix ?? 'GT';
      for (const exported of COMPONENT_NAMES) {
        addComponent({
          name: prefix + exported.slice('GT'.length),
          export: exported,
          filePath: '@grundtone/vue',
        });
      }
    }

    // Auto-import composables
    if (options.composables) {
      addImports(
        [...COMPOSABLE_NAMES, ...VALUE_NAMES].map(name => ({
          name,
          from: '@grundtone/vue',
        })),
      );

      // Auto-import validator factories from @grundtone/utils
      const validators = [
        'required',
        'email',
        'phone',
        'cpr',
        'cvr',
        'minLength',
        'maxLength',
        'pattern',
        'url',
        'composeValidators',
      ];
      addImports(
        validators.map(name => ({
          name,
          from: '@grundtone/utils',
        })),
      );

      // Needs Nuxt's cookie and state, so it is this module's own.
      addImports({
        name: 'useThemeMode',
        from: resolver.resolve('./runtime/use-theme-mode'),
      });
    }

    const { inlineScript, ...themeMode } =
      options.themeMode as Required<ModuleOptions>['themeMode'] &
        ThemeModeConfig;

    // Expose module options to runtime
    nuxt.options.runtimeConfig.public.grundtone = {
      theme: options.theme,
      components: options.components ?? true,
      composables: options.composables ?? true,
      prefix: options.prefix ?? 'GT',
      dialogDefaults: options.dialogDefaults,
      themeMode,
    };

    // Both sides: the server renders data-theme, the browser keeps it.
    addPlugin(resolver.resolve('./runtime/theme-mode-plugin'));
    if (inlineScript) {
      nuxt.options.app.head.script ??= [];
      nuxt.options.app.head.script.push({
        innerHTML: themeModeScript(themeMode),
        tagPriority: 'critical',
      });
    }

    if (options.dialogDefaults) {
      addPlugin(resolver.resolve('./runtime/dialog-defaults'));
    }

    // Apply the configured theme at runtime (the chosen or system light/dark
    // mode, followed live). Without this registration runtime/plugin.ts never
    // runs and the `theme` option has no effect.
    //
    // CLIENT-ONLY on purpose: applyThemeToDOM and getSystemThemeMode need
    // document / matchMedia and do nothing on the server, and there is no
    // server-side variable renderer in @grundtone/vue to reuse. The static
    // design-system CSS (nuxt.options.css above) still renders on the server,
    // so the theme overrides land on hydration.
    if (options.theme) {
      addPlugin({
        src: resolver.resolve('./runtime/plugin'),
        mode: 'client',
      });
    }

    // Dev warning if theme not configured
    if (!options.theme && nuxt.options.devtools) {
      // eslint-disable-next-line no-console -- intentional dev warning
      console.warn(
        '[Grundtone] Theme not configured. Add theme config to match your brand:\n' +
          '  grundtone: {\n' +
          '    theme: createTheme({ light: { primary: "#..." }, dark: { ... } })\n' +
          '  }\n' +
          'See: https://github.com/30Blackbirds/grundtone#theme-configuration',
      );
    }
  },
}) as NuxtModule<ModuleOptions>;
