# Nuxt 3 Installation

See the module at work on [grundtone.dev/nuxt](https://grundtone.dev/nuxt).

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
| `dialogDefaults` | `DialogDefaults` | `undefined` | Default look and close label of every dialog |
| `themeMode` | `{ default?, cookieName?, inlineScript? }` | see [below](#theme-mode) | Light, dark or system choice |

### Dialog defaults {#dialog-defaults}

Give every `GTModal`, `GTConfirmDialog` and `GTCommandPalette` the same look and close label. A prop
on a dialog still wins. The defaults also apply on the server.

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

### Light, dark or system {#theme-mode}

`useThemeMode()` is auto-imported. It is a writable ref with the person's choice: `'system'`,
`'light'` or `'dark'`.

```vue
<script setup>
const mode = useThemeMode();
</script>

<template>
  <GTRadioGroup
    v-model="mode"
    label="Theme"
    :options="[
      { label: 'System', value: 'system' },
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
    ]"
  />
</template>
```

Assigning a value changes the theme at once and stores it in a cookie for a year. The cookie holds
only the mode and is not set until someone chooses. The server reads it and renders
[`data-theme`](/guide/theme-configuration#data-theme) on `<html>`, so the first paint is right;
`system` renders no attribute. A cookie with any other value counts as no choice.

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    themeMode: { default: 'system', cookieName: 'grundtone-theme-mode', inlineScript: false },
  },
});
```

| Key | Default | Description |
| --- | --- | --- |
| `default` | `'system'` | Mode without a valid cookie |
| `cookieName` | `'grundtone-theme-mode'` | Name of the cookie |
| `inlineScript` | `false` | Apply the cookie with an inline script in `<head>`, for static pages |

The `theme` option follows the choice too, but its colours are applied in the browser. For brand
colours that are right in the first paint, define them with `light-dark()` in your CSS instead.

#### Static hosting and cached pages

A prerendered page (`nuxt generate`, or a `prerender` route rule), a cached page and an app with
`ssr: false` are rendered without the visitor's cookie. They come out in the `default` mode and are
corrected when the app starts, which can show as a flash. Set `inlineScript: true` to avoid it: a
small script in `<head>` applies the cookie before the first paint.

The script is off by default because a strict Content Security Policy blocks inline scripts. Its
text depends only on `default` and `cookieName`, so you can allow it by hash; a tool that adds
nonces or hashes to the scripts of a Nuxt page covers it as well. Pages rendered per request do not
need it. Do not let a CDN cache those pages for everyone: one visitor's mode would be served to all.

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
  `useDownload`, `useField`, `useFileDrop`, `useFormValidation`, `useStore`,
  `useTheme`, `useToast`
- `GT_DIALOG_DEFAULTS_KEY`, `GT_ICON_REGISTRY_KEY`, `provideDialogDefaults`

**Validators** (when `composables: true`), imported from `@grundtone/utils`: `required`, `email`,
`phone`, `cpr`, `cvr`, `date`, `datePast`, `dateFuture`, `password`, `passwordStrength`, `otp`,
`minLength`, `maxLength`, `pattern`, `url`, `composeValidators`.

Everything else, such as `GrundtoneThemeProvider` or the other exports of `@grundtone/vue`, is
imported by hand from `@grundtone/vue`.
