<script setup lang="ts">
  import GTStatusLamp from './StatusLamp.vue';
  import type { StatusLampState } from './types';

  const states: { state: StatusLampState; label: string }[] = [
    { state: 'ok', label: 'Forbundet' },
    { state: 'warning', label: 'Næsten fuld' },
    { state: 'error', label: 'Ingen forbindelse' },
    { state: 'idle', label: 'Slukket' },
    { state: 'busy', label: 'Synkroniserer' },
    { state: 'scheduled', label: 'Udgives i morgen' },
  ];
</script>

<template>
  <div class="gt-demo">
    <section
      v-for="size in ['md', 'sm'] as const"
      :key="size"
      class="gt-demo__section"
    >
      <h3>Size {{ size }}</h3>
      <div class="flex flex-wrap items-center gap-4">
        <GTStatusLamp
          v-for="{ state, label } in states"
          :key="state"
          :state="state"
          :label="label"
          :size="size"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Pulse while busy</h3>
      <GTStatusLamp state="busy" label="Synkroniserer" pulse />
    </section>

    <section class="gt-demo__section">
      <h3>Label for screen readers only</h3>
      <GTStatusLamp state="ok" label="Backup" label-hidden />
    </section>
  </div>
</template>
