<script setup lang="ts">
  import GTStack from './Stack.vue';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Default gap (md)</h3>
      <GTStack>
        <div>First</div>
        <div>Second</div>
        <div>Third</div>
      </GTStack>
    </section>

    <section class="gt-demo__section">
      <h3>Small and large gap</h3>
      <GTStack gap="xs">
        <div>One</div>
        <div>Two</div>
      </GTStack>
      <GTStack gap="2xl">
        <div>One</div>
        <div>Two</div>
      </GTStack>
    </section>
  </div>
</template>
