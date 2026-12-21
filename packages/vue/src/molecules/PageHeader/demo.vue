<script setup lang="ts">
  import GTPageHeader from './PageHeader.vue';
  import GTButton from '../../atoms/Button/Button.vue';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Title and actions</h3>
      <GTPageHeader title="Events" description="Everything on the calendar.">
        <GTButton variant="secondary">Export</GTButton>
        <GTButton>New event</GTButton>
      </GTPageHeader>
    </section>

    <section class="gt-demo__section">
      <h3>Title only, level 2</h3>
      <GTPageHeader title="Settings" :level="2" />
    </section>
  </div>
</template>
