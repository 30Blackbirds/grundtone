<script setup lang="ts">
  // The endorsement and the ways out of the docs, below every page.
  import { withBase } from 'vitepress';
</script>

<template>
  <section class="part-of" aria-label="About grundtone">
    <a
      class="part-of__logo"
      href="https://github.com/30Blackbirds"
      aria-label="grundtone, a part of 30blackbirds"
    >
      <img
        class="part-of__light"
        :src="withBase('/lockup-full.svg')"
        alt=""
        width="150"
        height="56"
      />
      <img
        class="part-of__dark"
        :src="withBase('/lockup-full-white.svg')"
        alt=""
        width="150"
        height="56"
      />
    </a>
    <p class="part-of__text">
      Open source under the MIT license. Made by 30blackbirds, and used in its
      own products.
    </p>
    <nav class="part-of__links" aria-label="More about grundtone">
      <a href="https://grundtone.dev">grundtone.dev</a>
      <a href="https://github.com/30Blackbirds/grundtone">GitHub</a>
      <a href="https://www.npmjs.com/package/@grundtone/vue">npm</a>
      <a :href="withBase('/changelog.html')">Changelog</a>
    </nav>
  </section>
</template>

<style scoped>
  .part-of {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2rem;
    align-items: center;
    margin-top: 3rem;
    padding-block: 1.5rem;
    border-top: 1px solid var(--vp-c-divider);
    font-size: 0.875rem;
    color: var(--vp-c-text-2);
  }

  .part-of__logo img {
    width: 9.375rem;
    height: auto;
  }

  .part-of__text {
    flex: 1 1 16rem;
    margin: 0;
    line-height: 1.5;
  }

  .part-of__links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
  }

  .part-of__links a {
    color: var(--vp-c-text-1);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .part-of__links a:hover {
    color: var(--vp-c-brand-1);
  }
</style>
