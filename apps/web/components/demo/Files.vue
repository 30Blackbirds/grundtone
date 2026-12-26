<script setup lang="ts">
  import { bands } from '../../../../fixtures/rockfaker';

  const items = bands.map(({ name }) => ({
    id: name,
    label: name,
    icon: 'folder',
    children: ['Setlist', 'Stage plan'].map(file => ({
      id: `${name}/${file}`,
      label: file,
      icon: 'file-text',
    })),
  }));
  const expanded = ref([items[0].id]);
  const selected = ref<string | number | null>(null);
</script>

<template>
  <GTTreeView
    v-model:expanded="expanded"
    v-model:selected="selected"
    :items="items"
    label="Band files"
  />
</template>
