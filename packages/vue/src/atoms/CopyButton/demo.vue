<script setup lang="ts">
  import GTCopyButton from './CopyButton.vue';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Variants and sizes</h3>
      <div class="flex flex-wrap items-center gap-4">
        <GTCopyButton value="https://example.com/setlist" />
        <GTCopyButton
          value="https://example.com/setlist"
          copy-text="Copy link"
          variant="primary"
        />
        <GTCopyButton
          value="https://example.com/setlist"
          copy-text="Copy link"
          size="sm"
        />
        <GTCopyButton
          value="https://example.com/setlist"
          copy-text="Copy link"
          variant="link"
        />
      </div>
    </section>
  </div>
</template>
