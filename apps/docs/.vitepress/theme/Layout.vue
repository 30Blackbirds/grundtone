<script setup lang="ts">
  import DefaultTheme from 'vitepress/theme-without-fonts';
  import PartOf from './components/PartOf.vue';

  const { Layout } = DefaultTheme;
</script>

<template>
  <Layout>
    <template #nav-bar-title-after>
      <span class="docs-part-of">a part of 30blackbirds</span>
    </template>
    <template #doc-after>
      <PartOf />
    </template>
  </Layout>
</template>
