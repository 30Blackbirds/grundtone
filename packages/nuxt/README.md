# @grundtone/nuxt

Nuxt module (3 and 4) for the [Grundtone](https://docs.grundtone.dev) design system. Auto-imports
components from `@grundtone/vue`, including components and composables.

## Installation

```bash
npm install -D @grundtone/nuxt
```

## Setup

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    prefix: 'GT', // component prefix (default)
  },
});
```

Components and composables are available globally without imports:

```vue
<template>
  <GrundtoneButton variant="primary">Submit</GrundtoneButton>
</template>

<script setup>
  const { theme, isDark } = useTheme();
</script>
```

## Options

| Option           | Type             | Default | Description                                   |
| ---------------- | ---------------- | ------- | --------------------------------------------- |
| `components`     | `boolean`        | `true`  | Auto-import components                        |
| `composables`    | `boolean`        | `true`  | Auto-import composables                       |
| `prefix`         | `string`         | `'GT'`  | Component name prefix; CSS classes keep `gt-` |
| `dialogDefaults` | `DialogDefaults` | —       | Default look of every dialog                  |
| `themeMode`      | `object`         | system  | Options for `useThemeMode()`                  |

`useThemeMode()` is a writable ref with the person's choice, `'system'`, `'light'` or `'dark'`. It
is kept in a cookie, so the server renders the right theme at once.

## Documentation

See [docs.grundtone.dev](https://docs.grundtone.dev) for full setup guide and configuration options.

## License

MIT
