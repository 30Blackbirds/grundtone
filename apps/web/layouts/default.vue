<script setup lang="ts">
  const route = useRoute();
  // /studio is in Danish, the rest of the site in English.
  const skipLabel = computed(() =>
    route.path.startsWith('/studio') ? 'Spring til indhold' : 'Skip to content',
  );
</script>

<template>
  <div class="site">
    <GTSkipLink href="#main">{{ skipLabel }}</GTSkipLink>
    <SiteHeader />
    <main id="main" class="site-main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
