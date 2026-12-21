<script setup lang="ts">
  import { ref } from 'vue';
  import GTFocusPoint from './FocusPoint.vue';
  import type { FocusPointValue } from './types';

  // An inline SVG data URL keeps the demo free of network requests.
  const photo =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">' +
        '<rect width="480" height="300" fill="#3381cc"/>' +
        '<rect y="200" width="480" height="100" fill="#1f4e7a"/>' +
        '<circle cx="360" cy="90" r="40" fill="#f2b84b"/></svg>',
    );

  const point = ref<FocusPointValue | null>({ x: 0.75, y: 0.3 });
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Click, arrows, Delete</h3>
      <div style="max-inline-size: 28rem">
        <GTFocusPoint v-model="point" :src="photo" alt="Sun over a harbour" />
      </div>
      <p>Value: {{ point ? `${point.x}, ${point.y}` : 'null' }}</p>
    </section>

    <section class="gt-demo__section">
      <h3>Read-only</h3>
      <div style="max-inline-size: 20rem">
        <GTFocusPoint
          :model-value="{ x: 0.3, y: 0.6 }"
          :src="photo"
          alt="Sun over a harbour"
          disabled
          hint=""
        />
      </div>
    </section>
  </div>
</template>
