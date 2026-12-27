<script setup lang="ts">
  import GTSkeleton from './Skeleton.vue';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Rows in a list</h3>
      <div aria-busy="true" style="display: grid; gap: 1rem; max-width: 24rem">
        <span class="sr-only" role="status">Loading members</span>
        <div v-for="n in 3" :key="n" class="flex items-center gap-4">
          <GTSkeleton shape="circle" />
          <GTSkeleton :lines="2" />
        </div>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Card</h3>
      <div style="max-width: 16rem">
        <GTSkeleton shape="block" height="8rem" />
        <GTSkeleton :lines="3" />
      </div>
    </section>
  </div>
</template>
