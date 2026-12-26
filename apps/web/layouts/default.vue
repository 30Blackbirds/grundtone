<script setup lang="ts">
  const route = useRoute();
  // /studio is in Danish, the rest of the site in English.
  const skipLabel = computed(() =>
    route.path.startsWith('/studio') ? 'Spring til indhold' : 'Skip to content',
  );

  // The cards are drawn as windows on a desk by the themes that ask for it.
  const { entry } = useSiteTheme();
  useHead({
    bodyAttrs: {
      class: () => (entry.value.windows ? 'desk window-striped' : ''),
    },
  });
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
