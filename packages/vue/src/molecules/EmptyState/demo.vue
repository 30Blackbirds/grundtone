<script setup lang="ts">
  import { ref } from 'vue';
  import GTEmptyState from './EmptyState.vue';
  import { GTButton } from '../../atoms/Button';

  const filtered = ref(false);
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>With an action</h3>
      <GTEmptyState
        title="Ingen koncerter endnu"
        text="Koncerter du opretter, vises her."
        :heading-level="4"
      >
        <GTButton size="sm">Opret koncert</GTButton>
      </GTEmptyState>
    </section>

    <section class="gt-demo__section">
      <h3>After a filter (live)</h3>
      <GTButton size="sm" variant="secondary" @click="filtered = !filtered">
        {{ filtered ? 'Nulstil filter' : 'Filtrer på "zeppelin"' }}
      </GTButton>
      <GTEmptyState
        v-if="filtered"
        title="Ingen resultater"
        text="Prøv et andet søgeord."
        :heading-level="4"
        live
      />
    </section>
  </div>
</template>
