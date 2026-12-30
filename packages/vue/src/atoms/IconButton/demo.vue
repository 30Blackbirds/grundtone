<script setup lang="ts">
  import GTIconButton from './IconButton.vue';
  import { ref } from 'vue';
  import { GTButton } from '../Button';

  const on = ref(true);
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Variants</h3>
      <div class="flex flex-wrap items-center gap-4">
        <GTIconButton icon="pencil" label="Rename the setlist" />
        <GTIconButton icon="plus" label="Add a song" variant="primary" />
        <GTIconButton icon="search" label="Find a song" variant="secondary" />
        <GTIconButton icon="trash" label="Delete the song" variant="negative" />
        <GTIconButton icon="close" label="Close the panel" variant="unstyled" />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Sizes, beside a text button</h3>
      <div class="flex flex-wrap items-center gap-4">
        <template v-for="size in ['sm', 'md', 'lg'] as const" :key="size">
          <GTButton variant="outlined" :size="size">Save</GTButton>
          <GTIconButton icon="pencil" label="Rename the setlist" :size="size" />
        </template>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>On or off</h3>
      <div class="flex flex-wrap items-center gap-4">
        <GTIconButton
          v-for="variant in ['outlined', 'primary', 'unstyled'] as const"
          :key="variant"
          icon="eye"
          label="Preview"
          :variant="variant"
          :aria-pressed="on"
          @click="on = !on"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Disabled and loading</h3>
      <div class="flex flex-wrap items-center gap-4">
        <GTIconButton icon="trash" label="Delete the song" disabled />
        <GTIconButton icon="pencil" label="Rename the setlist" loading />
      </div>
    </section>
  </div>
</template>
