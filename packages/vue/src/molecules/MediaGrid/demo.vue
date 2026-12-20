<script setup lang="ts">
  import { ref } from 'vue';
  import GTMediaGrid from './MediaGrid.vue';
  import { GTBadge } from '../../atoms/Badge';
  import type { MediaDragStartDetail, MediaId, MediaItem } from './types';

  // Inline SVG data URLs keep the demo free of network requests.
  function swatch(fill: string, shape: string) {
    return (
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">` +
          `<rect width="160" height="120" fill="${fill}"/>${shape}</svg>`,
      )
    );
  }

  const items: MediaItem[] = [
    {
      id: 'harbour',
      name: 'harbour.jpg',
      src: swatch('#3381cc', '<circle cx="120" cy="30" r="14" fill="#fff"/>'),
      meta: '1.2 MB · 12 Dec',
    },
    {
      id: 'field',
      name: 'field.jpg',
      src: swatch(
        '#4f8a3c',
        '<rect y="80" width="160" height="40" fill="#2d5a1f"/>',
      ),
      meta: '860 KB · 10 Dec',
    },
    { id: 'brief', name: 'brief.pdf', meta: '240 KB · 9 Dec' },
    {
      id: 'dusk',
      name: 'dusk.jpg',
      src: swatch('#7a3c8a', '<circle cx="80" cy="90" r="30" fill="#f2b84b"/>'),
      meta: '2.4 MB · 8 Dec',
    },
    { id: 'notes', name: 'notes.txt', meta: '4 KB · 8 Dec', disabled: true },
    {
      id: 'sand',
      name: 'sand.jpg',
      src: swatch(
        '#d9b77e',
        '<path d="M0 90 Q80 60 160 90 V120 H0z" fill="#b8925a"/>',
      ),
      meta: '1.1 MB · 2 Dec',
    },
  ];

  const many = ref<MediaId[]>(['harbour']);
  const one = ref<MediaId | null>(null);
  const loading = ref(true);
  const dragged = ref('');

  function onDragstart(d: MediaDragStartDetail) {
    dragged.value = d.items.map(i => i.name).join(', ');
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Multiple selection</h3>
      <p>
        Arrow keys move, Space selects, Shift extends, Cmd/Ctrl+click adds.
        Selected: {{ many.join(', ') || 'none' }}
      </p>
      <GTMediaGrid
        v-model:selected="many"
        :items="items"
        multiple
        label="Media"
        @dragstart="onDragstart"
      >
        <template #icon="{ item }">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <text x="3" y="16" font-size="7" fill="currentColor">
              {{ item.name.split('.').pop()?.toUpperCase() }}
            </text>
          </svg>
        </template>
        <template #badge="{ item }">
          <GTBadge v-if="item.id === 'dusk'" variant="warning" size="sm">
            Draft
          </GTBadge>
        </template>
      </GTMediaGrid>
      <p v-if="dragged">Dragging: {{ dragged }}</p>
    </section>

    <section class="gt-demo__section">
      <h3>Single selection, three columns</h3>
      <GTMediaGrid
        v-model:selected="one"
        :items="items.slice(0, 3)"
        :columns="3"
        label="Pick a cover"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Loading</h3>
      <label>
        <input v-model="loading" type="checkbox" />
        loading
      </label>
      <GTMediaGrid
        :items="loading ? [] : items.slice(0, 4)"
        :loading="loading"
        :skeleton-count="4"
        label="Recent uploads"
      />
    </section>
  </div>
</template>
