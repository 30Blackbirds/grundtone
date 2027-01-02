<script setup lang="ts">
  import { ref } from 'vue';
  import GTToggleGroup from './ToggleGroup.vue';

  const view = ref('list');
  const views = [
    { value: 'list', label: 'List', icon: 'list' },
    { value: 'files', label: 'Files', icon: 'files' },
    { value: 'history', label: 'History', icon: 'history' },
  ];
  const days = ref(['fri', 'sat']);
  const dayOptions = [
    { value: 'thu', label: 'Thu' },
    { value: 'fri', label: 'Fri' },
    { value: 'sat', label: 'Sat' },
    { value: 'sun', label: 'Sun', disabled: true },
  ];
  const sizes = ['sm', 'md', 'lg'] as const;
  const row =
    'display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>One of several</h3>
      <div :style="row">
        <GTToggleGroup v-model="view" :options="views" aria-label="View" />
        <GTToggleGroup
          v-model="view"
          :options="views"
          aria-label="View, icons only"
          icon-only
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Any number</h3>
      <GTToggleGroup
        v-model="days"
        :options="dayOptions"
        aria-label="Days"
        multiple
      />
    </section>

    <section class="gt-demo__section">
      <h3>Sizes</h3>
      <div :style="row">
        <GTToggleGroup
          v-for="size in sizes"
          :key="size"
          v-model="view"
          :options="views"
          :size="size"
          :aria-label="`View, ${size}`"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>As wide as its container, and disabled</h3>
      <GTToggleGroup v-model="view" :options="views" aria-label="View" block />
      <br />
      <GTToggleGroup
        v-model="view"
        :options="views"
        aria-label="View"
        disabled
      />
    </section>
  </div>
</template>
