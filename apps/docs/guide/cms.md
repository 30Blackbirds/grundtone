# Grundtone with a CMS

A CMS holds the content. Grundtone decides how it looks. They meet in one place: a component that
picks a Grundtone component for each kind of content block. So you can change either of them without
touching the other.

## How the pieces fit

| Part        | Owns                                    | Knows nothing about      |
| ----------- | --------------------------------------- | ------------------------ |
| CMS         | Texts, images and the order of blocks   | Colours, fonts, spacing  |
| Your site   | Which component shows which block       | —                        |
| Grundtone   | How each component looks, from the theme | Where the content comes from |

Keep colours and spacing out of the CMS. Let editors choose between kinds of block, not between
colours: then a new theme reaches every page at once.

## One component for the blocks

Most headless CMSs give a page as a list of blocks, each with a type and some fields. Describe the
blocks you support:

```ts
// blocks.ts
export type Block = { id: string } & (
  | { type: 'hero'; title: string; text?: string }
  | { type: 'cards'; cards: Card[] }
  | { type: 'faq'; questions: { question: string; answer: string }[] }
);

export interface Card {
  title: string;
  text: string;
  href: string;
  image?: string;
  imageAlt?: string;
}
```

Then choose a component for each:

```vue
<!-- PageBlocks.vue -->
<script setup lang="ts">
import { GTAccordion, GTAccordionItem, GTCard, GTHero } from '@grundtone/vue';
import type { Block } from './blocks';

defineProps<{ blocks: Block[] }>();
</script>

<template>
  <template v-for="block in blocks" :key="block.id">
    <GTHero
      v-if="block.type === 'hero'"
      :title="block.title"
      :subtitle="block.text"
      :heading-level="block.id === blocks[0]?.id ? 1 : 2"
    />

    <div v-else-if="block.type === 'cards'" class="cards">
      <GTCard
        v-for="card in block.cards"
        :key="card.href"
        nav
        :href="card.href"
        :title="card.title"
        :heading-level="2"
        :image="card.image"
        :image-alt="card.imageAlt"
      >
        {{ card.text }}
      </GTCard>
    </div>

    <GTAccordion v-else-if="block.type === 'faq'">
      <GTAccordionItem
        v-for="item in block.questions"
        :key="item.question"
        :heading="item.question"
      >
        {{ item.answer }}
      </GTAccordionItem>
    </GTAccordion>
  </template>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: var(--space-lg);
}
</style>
```

A block of a type you do not know shows nothing, so an editor can add a new kind of block before the
site supports it.

With the [Nuxt module](/vue/nuxt) you can leave out the import of the components.

## Good to know

- **Rich text:** put the HTML in an element with the class [`prose`](/web/c-prose). It styles
  headings, lists and code without classes in the content. Only use `v-html` with HTML that your CMS
  or your own server has cleaned.
- **Headings:** give a page one `h1`. Above, only the first block can be it.
- **Images:** ask editors for a description, and pass it on as `image-alt`.
- **Header and footer:** Grundtone has no finished site header or footer. Write them in your site,
  with the theme's [CSS variables](/web/custom-properties).
- **Server rendering:** the components render on the server, so the content is in the HTML that
  search engines and readers get.

## Resotone

[Resotone](https://github.com/30Blackbirds/resotone) is an open source, self-hosted headless CMS from
the same makers. It is in beta. Neither needs the other: Grundtone works with any CMS, and Resotone
with any design system.

Its pages have a list of components, each with a type and its fields, which fits the pattern above.
See [its guide to Nuxt](https://github.com/30Blackbirds/resotone/blob/main/docs/nuxt.md), or start from
[its example site](https://github.com/30Blackbirds/resotone/tree/main/examples/nuxt-grundtone), which is
built with Grundtone.

## See also

- [Theme Configuration](/guide/theme-configuration)
- [Hero](/vue/hero), [Card](/vue/card) and [Accordion](/vue/accordion)
