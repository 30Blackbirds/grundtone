<script setup lang="ts">
  // The open source identity owns the navigation: its pages, Docs and GitHub
  // are the primary destinations. Studio is the ONE highlighted button on the
  // right (the usual "Get Started" slot), phrased as a tier, not as a
  // competing product. Header chrome is English.
  const route = useRoute();
  const onStudio = computed(() => route.path.startsWith('/studio'));
</script>

<template>
  <header class="site-header">
    <nav class="site-header__inner" aria-label="Main navigation">
      <!-- Official wordmark (packages/core/assets/wordmark*.svg) — light/dark
           variant via <picture> so the mark reads on both themes without JS. -->
      <NuxtLink to="/" class="site-header__brand" aria-label="grundtone — home">
        <picture>
          <source
            srcset="/wordmark-white.svg"
            media="(prefers-color-scheme: dark)"
          />
          <img
            src="/wordmark.svg"
            alt="grundtone"
            class="site-header__wordmark"
            width="140"
            height="30"
          />
        </picture>
        <span v-if="onStudio" class="site-header__tier">Studio</span>
      </NuxtLink>
      <a class="site-header__part-of" href="https://github.com/30Blackbirds">
        a part of 30blackbirds
      </a>

      <div class="site-header__links">
        <NuxtLink to="/vue">Vue</NuxtLink>
        <NuxtLink to="/nuxt">Nuxt</NuxtLink>
        <NuxtLink to="/themes">Themes</NuxtLink>
        <a href="https://docs.grundtone.dev">Docs</a>
        <a href="https://github.com/30Blackbirds/grundtone">GitHub</a>
      </div>

      <div class="site-header__cta">
        <GTButton
          v-if="!onStudio"
          as="a"
          href="/studio"
          variant="outlined"
          size="sm"
        >
          Studio — no code
        </GTButton>
        <GTButton v-else as="a" href="/" variant="unstyled" size="sm">
          ← grundtone open source
        </GTButton>
      </div>
    </nav>
  </header>
</template>
