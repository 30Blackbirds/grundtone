<script setup lang="ts">
  import GTDivider from './Divider.vue';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Plain</h3>
      <p>Content above</p>
      <GTDivider />
      <p>Content below</p>
    </section>

    <section class="gt-demo__section">
      <h3>With a label</h3>
      <GTDivider label="eller" />
      <GTDivider>or continue with</GTDivider>
    </section>

    <section class="gt-demo__section">
      <h3>Spacing</h3>
      <GTDivider spacing="xs" />
      <GTDivider spacing="lg" />
      <GTDivider spacing="2xl" />
    </section>
  </div>
</template>
