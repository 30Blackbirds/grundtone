# Vue 3 Installation

Try the components and switch the theme on [grundtone.dev/vue](https://grundtone.dev/vue).

Install the Vue component library and design system:

```bash
npm install @grundtone/vue @grundtone/design-system @grundtone/core
```

## Vite configuration

Configure SCSS token injection so design-system tokens are available in all components:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@grundtone/design-system/scss/lib" as tokens;`,
      },
    },
  },
});
```

## Import CSS

Import the component styles and the fonts in your app entry point. `style.css` already contains the
design-system tokens and utilities, so there is no separate design-system import. `fonts.css`
loads the self-hosted IBM Plex fonts as separate font files; without it the text falls back to
the system font:

```ts
// main.ts
import '@grundtone/vue/dist/style.css';
import '@grundtone/design-system/fonts.css';
```

The Nuxt module adds both files for you, see [Nuxt](/vue/nuxt).

## Use components

All components are named exports from `@grundtone/vue`:

```vue
<script setup>
import { GTButton } from '@grundtone/vue';
</script>

<template>
  <GTButton variant="primary">Submit</GTButton>
  <GTButton variant="outlined" rounded="full">Cancel</GTButton>
</template>
```

Your bundler takes only the components a page imports. A page with one button gets about 3 KB of
script from the library, gzipped. The rich text editor is about 120 KB, and only comes along where
you use `GTRichText`. The styles are one file for all components.

## Use tokens in your own SCSS

With the Vite configuration above, design-system tokens are available in any component:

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
