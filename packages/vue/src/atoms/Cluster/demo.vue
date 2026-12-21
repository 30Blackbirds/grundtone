<script setup lang="ts">
  import GTCluster from './Cluster.vue';
  import GTButton from '../Button/Button.vue';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Wrapping row</h3>
      <GTCluster gap="sm">
        <GTButton variant="secondary">One</GTButton>
        <GTButton variant="secondary">Two</GTButton>
        <GTButton variant="secondary">Three</GTButton>
        <GTButton variant="secondary">Four</GTButton>
      </GTCluster>
    </section>

    <section class="gt-demo__section">
      <h3>Spread to both ends</h3>
      <GTCluster justify="between">
        <strong>Left</strong>
        <GTButton>Right</GTButton>
      </GTCluster>
    </section>
  </div>
</template>
