<script setup lang="ts">
  import GTAvatar from './Avatar.vue';

  // An inline SVG data URL keeps the demo free of network requests.
  const photo =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
        '<rect width="64" height="64" fill="#3381cc"/>' +
        '<circle cx="32" cy="26" r="12" fill="#cfe2f3"/>' +
        '<path d="M10 64a22 22 0 0 1 44 0z" fill="#cfe2f3"/></svg>',
    );
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Sizes</h3>
      <div class="flex flex-wrap items-center gap-2">
        <GTAvatar name="Anna Holm" size="xs" />
        <GTAvatar name="Anna Holm" size="sm" />
        <GTAvatar name="Anna Holm" size="md" />
        <GTAvatar name="Anna Holm" size="lg" />
        <GTAvatar name="Anna Holm" size="xl" />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Photo, and fallback when it fails</h3>
      <div class="flex flex-wrap items-center gap-2">
        <GTAvatar name="Anna Holm" :src="photo" />
        <GTAvatar name="Bo Jensen" src="/does-not-exist.jpg" />
        <GTAvatar />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Square, for organisations and places</h3>
      <div class="flex flex-wrap items-center gap-2">
        <GTAvatar name="North Studio" shape="square" />
        <GTAvatar name="Harbour Hall" shape="square" size="lg" />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Decorative, next to a visible name</h3>
      <div class="flex items-center gap-2">
        <GTAvatar name="Anna Holm" size="sm" decorative />
        <span>Anna Holm</span>
      </div>
    </section>
  </div>
</template>
