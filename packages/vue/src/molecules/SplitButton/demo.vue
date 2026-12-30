<script setup lang="ts">
  import { ref } from 'vue';
  import GTSplitButton from './SplitButton.vue';

  const last = ref('');
  const groups = [
    {
      items: [
        { label: 'Publish later', value: 'later', icon: 'clock' },
        { label: 'Save as draft', value: 'draft', icon: 'file' },
      ],
    },
    {
      items: [
        { label: 'Unpublish', value: 'unpublish', icon: 'trash', danger: true },
      ],
    },
  ];
  const variants = ['primary', 'secondary', 'outlined', 'negative'] as const;
  const sizes = ['sm', 'md', 'lg'] as const;
  const row =
    'display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>One main action, and others in a menu</h3>
      <GTSplitButton
        :groups="groups"
        menu-label="More ways to publish"
        @click="last = 'Publish'"
        @select="last = $event.label"
      >
        Publish
      </GTSplitButton>
      <p v-if="last" role="status">{{ last }}</p>
    </section>

    <section class="gt-demo__section">
      <h3>Variants</h3>
      <div :style="row">
        <GTSplitButton
          v-for="variant in variants"
          :key="variant"
          :groups="groups"
          :variant="variant"
        >
          {{ variant }}
        </GTSplitButton>
        <GTSplitButton :groups="groups" variant="outlined" raised>
          raised
        </GTSplitButton>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Sizes</h3>
      <div :style="row">
        <GTSplitButton
          v-for="size in sizes"
          :key="size"
          :groups="groups"
          :size="size"
        >
          {{ size }}
        </GTSplitButton>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Each half turned off</h3>
      <div :style="row">
        <GTSplitButton :groups="groups" disabled>Main disabled</GTSplitButton>
        <GTSplitButton :groups="groups" menu-disabled>
          Menu disabled
        </GTSplitButton>
        <GTSplitButton :groups="groups" loading>Loading</GTSplitButton>
      </div>
    </section>
  </div>
</template>
