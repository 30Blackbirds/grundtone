<script setup lang="ts">
  defineProps<{ links: { href: string; title: string; text: string }[] }>();
</script>

<template>
  <section class="section" aria-labelledby="next-heading">
    <h2 id="next-heading">Where to go next</h2>
    <ul class="nextlinks">
      <li v-for="link in links" :key="link.href">
        <NuxtLink :to="link.href">{{ link.title }}</NuxtLink>
        <span>{{ link.text }}</span>
      </li>
    </ul>
    <p class="section__lead">
      grundtone is MIT licensed and
      <a href="https://github.com/30Blackbirds">a part of 30blackbirds</a>.
    </p>
  </section>
</template>
