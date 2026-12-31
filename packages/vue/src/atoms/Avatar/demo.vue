<script setup lang="ts">
  import GTAvatar from './Avatar.vue';
  import { people, places, venues } from '../../../../../fixtures/rockfaker';

  const [person, other] = people;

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
        <GTAvatar :name="person.fullName" size="xs" />
        <GTAvatar :name="person.fullName" size="sm" />
        <GTAvatar :name="person.fullName" size="md" />
        <GTAvatar :name="person.fullName" size="lg" />
        <GTAvatar :name="person.fullName" size="xl" />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Photo, and fallback when it fails</h3>
      <div class="flex flex-wrap items-center gap-2">
        <GTAvatar :name="person.fullName" :src="photo" />
        <GTAvatar :name="other.fullName" src="/does-not-exist.jpg" />
        <GTAvatar />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Square, for organisations and places</h3>
      <div class="flex flex-wrap items-center gap-2">
        <GTAvatar :name="places[0].name" shape="square" />
        <GTAvatar :name="venues[0].name" shape="square" size="lg" />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Not known, or only invited</h3>
      <div class="flex flex-wrap items-center gap-2">
        <GTAvatar name="Invited" size="sm" unknown />
        <GTAvatar name="Invited" unknown />
        <GTAvatar name="Invited" shape="square" size="lg" unknown />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Decorative, next to a visible name</h3>
      <div class="flex items-center gap-2">
        <GTAvatar :name="person.fullName" size="sm" decorative />
        <span>{{ person.fullName }}</span>
      </div>
    </section>
  </div>
</template>
