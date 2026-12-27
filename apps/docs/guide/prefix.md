# Component Prefix

Every Grundtone component starts with **GT**, such as `<GTButton>`, and most of their CSS classes start with
`gt-`, such as `.gt-btn`. You can rename the components. The classes stay as they are.

The prefix avoids collisions with other libraries and shows which components belong to the design
system.

## Rename the components

### Nuxt

Set `prefix` in `nuxt.config.ts`. It changes the names of the auto-imported components:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    prefix: 'Acme',
  },
});
```

```vue
<template>
  <AcmeButton variant="primary">Submit</AcmeButton>
</template>
```

The HTML is the same as before, so the styles still apply:

```html
<button class="gt-btn gt-btn--primary gt-btn--md">Submit</button>
```

### Vue

Choose the name where you import the component:

```vue
<script setup>
import { GTButton as AcmeButton } from '@grundtone/vue';
</script>

<template>
  <AcmeButton variant="primary">Submit</AcmeButton>
</template>
```

## CSS classes keep `gt-`

::: warning Do not change the class prefix
`defineGrundtoneConfig({ prefix: 'Acme' })` from `@grundtone/core` changes the class names that components
write, for example to `acme-btn`. The CSS in `@grundtone/vue` is built with `gt-`, so those components lose
their styles. A Sass variable in your own build cannot change CSS that is already built.
:::

Leave that `prefix` at its default unless you write all the component CSS yourself. To change how
components look, use [the theme](/guide/theme-configuration) and not the class names.

Some components, such as `GTTable`, `GTHero` and `GTCarousel`, have classes without a prefix.
