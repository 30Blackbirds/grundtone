<script setup lang="ts">
  import { ref } from 'vue';
  import GTPagination from './Pagination.vue';

  const simple = ref(1);
  const numbered = ref(5);
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Previous and next</h3>
      <GTPagination v-model:page="simple" :page-size="25" :total="240" />
    </section>

    <section class="gt-demo__section">
      <h3>With page numbers</h3>
      <GTPagination
        v-model:page="numbered"
        :page-size="10"
        :total="240"
        show-pages
      />
    </section>
  </div>
</template>
