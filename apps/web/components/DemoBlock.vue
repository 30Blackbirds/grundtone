<script setup lang="ts">
  import { docsPage } from '../lib/components';

  defineProps<{
    title: string;
    /** The docs pages of what is shown: slug and name */
    docs: [slug: string, name: string][];
  }>();
</script>

<template>
  <section class="demo">
    <h3 class="demo__title">{{ title }}</h3>
    <div class="demo__stage"><slot /></div>
    <p class="demo__docs">
      Docs:
      <a
        v-for="[slug, name] in docs"
        :key="slug"
        :href="docsPage(`vue/${slug}`)"
      >
        {{ name }}
      </a>
    </p>
  </section>
</template>
