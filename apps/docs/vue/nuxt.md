# Nuxt 3 Installation

Install the Nuxt module — it pulls in `@grundtone/vue`, `@grundtone/design-system`, and all dependencies automatically:

```bash
npm install -D @grundtone/nuxt
```

## Module configuration

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    prefix: 'GT',        // Component name prefix (default)
    components: true,     // Auto-import components (default)
    composables: true,    // Auto-import composables (default)
  },
});
```

The module automatically:
- Auto-imports all components with the configured prefix
- Injects the component CSS bundle from `@grundtone/vue` (custom properties and component styles)
- Adds `@grundtone/design-system/fonts.css`, the self-hosted IBM Plex fonts
- Wires the SCSS token namespace, so `tokens.space()` and friends work in your own styles
- When `theme` is set, registers a client plugin that applies it and follows the system light or dark mode

No manual CSS imports needed.

## Use components

Components are auto-imported with the configured prefix — no import statements needed:

```vue
<template>
  <GTButton variant="primary">Submit</GTButton>
  <GTButton variant="outlined" rounded="full">Cancel</GTButton>
</template>
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `prefix` | `string` | `'GT'` | Component name prefix |
| `components` | `boolean` | `true` | Auto-import components |
| `composables` | `boolean` | `true` | Auto-import composables |
| `theme` | `{ light?: Theme; dark?: Theme }` | `undefined` | Theme configuration. Set it to match your brand: without it the module warns in development and the client plugin does not run |
| `dialogDefaults` | `DialogDefaults` | `undefined` | Default look of every dialog |

### Dialog defaults {#dialog-defaults}

Give every `GTModal`, `GTConfirmDialog` and `GTCommandPalette` the same look. A prop on a dialog
still wins. The defaults also apply on the server.

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    dialogDefaults: { variant: 'window', closePosition: 'start', titleAlign: 'center' },
  },
});
```

See [Modal](/vue/modal#dialog-defaults) for the available keys.

## Remove prefix

Set `prefix: ''` to use component names directly:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    prefix: '',
  },
});
```

```vue
<template>
  <Button variant="primary">Submit</Button>
</template>
```

## SCSS tokens in Nuxt

To use design-system SCSS tokens in your own components, configure Vite in `nuxt.config.ts`:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@grundtone/design-system/scss/lib" as tokens;`,
        },
      },
    },
  },
});
```

Then use tokens in any component:

```vue
<style lang="scss">
.my-card {
  background: tokens.color('surface');
  padding: tokens.space('md');
  border-radius: tokens.radius('lg');
  box-shadow: tokens.shadow('sm');
}
</style>
```

## What gets auto-imported

Everything is registered from the `@grundtone/vue` package entry, from a fixed list of names that a
test keeps in step with the package exports.

**Components.** Every `GT*` component, under the configured `prefix`.

**Composables and values** (when `composables: true`), imported from `@grundtone/vue`:

- `useCommandPaletteShortcut`, `useDateField`, `useDawaAutocomplete`, `useDebouncedRef`,
  `useDownload`, `useField`, `useFileDrop`, `useFormValidation`, `useTheme`, `useToast`
- `GT_DIALOG_DEFAULTS_KEY`, `GT_ICON_REGISTRY_KEY`, `provideDialogDefaults`

**Validators** (when `composables: true`), imported from `@grundtone/utils`: `required`, `email`,
`phone`, `cpr`, `cvr`, `minLength`, `maxLength`, `pattern`, `url`, `composeValidators`.

Everything else, such as `GrundtoneThemeProvider` or the other exports of `@grundtone/vue`, is
imported by hand from `@grundtone/vue`.
