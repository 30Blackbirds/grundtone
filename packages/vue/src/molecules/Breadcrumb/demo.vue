<script setup lang="ts">
  import { computed, ref } from 'vue';
  import GTBreadcrumb from './Breadcrumb.vue';

  const path = ['Page', 'Grid', 'Column', 'Text'];
  const depth = ref(path.length);
  const chosen = computed(() =>
    path.slice(0, depth.value).map((label, value) => ({ label, value })),
  );
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Basic (3 levels)</h3>
      <GTBreadcrumb
        :items="[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: 'Current Post' },
        ]"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Deep hierarchy (5 levels)</h3>
      <GTBreadcrumb
        :items="[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Clothing', href: '/products/clothing' },
          { label: 'T-shirts', href: '/products/clothing/t-shirts' },
          { label: 'Design Tokens Tee' },
        ]"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Custom separator</h3>
      <GTBreadcrumb
        separator="→"
        :items="[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Settings', href: '/settings' },
          { label: 'Profile' },
        ]"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Buttons, for a path on the same page</h3>
      <GTBreadcrumb
        aria-label="Selected component"
        :items="chosen"
        @select="(_, index) => (depth = index + 1)"
      />
    </section>
  </div>
</template>
