<script setup lang="ts">
  import GTCheckList from './CheckList.vue';

  const items = [
    { text: 'See bookings', ok: true },
    { text: 'Invite people', ok: true },
    { text: 'Change prices', ok: false },
    { text: 'Delete the place', ok: false },
  ];
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Default</h3>
      <GTCheckList :items="items" ok-label="Can" not-ok-label="Cannot" />
    </section>

    <section class="gt-demo__section">
      <h3>Small</h3>
      <GTCheckList :items="items" size="sm" />
    </section>
  </div>
</template>
