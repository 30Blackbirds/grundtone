<script setup lang="ts">
  import { ref } from 'vue';
  import {
    bands,
    people,
    places,
    venues,
  } from '../../../../../fixtures/rockfaker';
  import { GTStatusLamp } from '../../atoms/StatusLamp';
  import GTItemPicker from './ItemPicker.vue';
  import type { ItemPickerItem } from './types';

  interface Page extends ItemPickerItem {
    live: boolean;
  }

  const pages: Page[] = [...bands, ...venues, ...places].map(({ name }, i) => ({
    value: `page-${i}`,
    label: name,
    live: i % 3 !== 1,
  }));
  const artists = [
    ...bands.map(({ name, genre }) => ({ label: name, description: genre })),
    ...people.map(({ fullName }) => ({ label: fullName, description: 'Solo' })),
  ].map(artist => ({ ...artist, value: artist.label }));

  const page = ref<Page[]>(pages.slice(0, 1));
  const lineUp = ref(artists.slice(0, 2));
  const wrong = ref<ItemPickerItem[]>([
    {
      value: 'gone',
      label: 'Deleted page',
      errorText: 'Choose another page, or remove the link.',
    },
  ]);

  const matching = <T extends ItemPickerItem>(items: T[], query: string) =>
    items.filter(({ label }) =>
      label.toLowerCase().includes(query.trim().toLowerCase()),
    );
  /** As a server would: after a moment, and only the first ones. */
  async function find(query: string) {
    await new Promise(done => setTimeout(done, 300));
    if (query === 'error') throw new Error('No answer');
    const found = matching(artists, query);
    return { items: found.slice(0, 5), total: found.length };
  }
  const headliner = ref(artists.slice(0, 1));
  const guests = ref(artists.slice(1, 3));

  const foundPages = ref(pages);
  const foundArtists = ref(artists);
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>One</h3>
      <GTItemPicker
        v-model="page"
        label="Link"
        search-label="Search pages"
        :suggestions="foundPages"
        @search="foundPages = matching(pages, $event)"
      >
        <template #item="{ item }">
          <span style="display: flex; align-items: center; gap: 0.5rem">
            <GTStatusLamp
              :state="item.live ? 'ok' : 'idle'"
              :label="item.live ? 'Published' : 'Draft'"
              label-hidden
            />
            <span>{{ item.label }}</span>
          </span>
        </template>
        <template #suggestion="{ suggestion }">
          <span style="display: flex; align-items: center; gap: 0.5rem">
            <GTStatusLamp
              :state="suggestion.live ? 'ok' : 'idle'"
              :label="suggestion.live ? 'Published' : 'Draft'"
              label-hidden
            />
            <span>{{ suggestion.label }}</span>
          </span>
        </template>
        <template #note="{ count }">{{ count }} pages</template>
      </GTItemPicker>
    </section>

    <section class="gt-demo__section">
      <h3>Several, in order</h3>
      <GTItemPicker
        v-model="lineUp"
        label="Line-up"
        help-text="At most four artists."
        search-label="Search artists"
        choose-text="Add artist"
        multiple
        :max="4"
        :suggestions="foundArtists"
        @search="foundArtists = matching(artists, $event)"
      />
    </section>

    <section class="gt-demo__section">
      <h3>On one line</h3>
      <GTItemPicker
        v-model="headliner"
        label="Headliner"
        help-text="Write “error” to see a search that fails."
        search-label="Search artists"
        compact
        mark-match
        :find="find"
      />
      <GTItemPicker
        v-model="guests"
        label="Guests"
        search-label="Search artists"
        compact
        mark-match
        multiple
        :find="find"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Something is wrong with the chosen one</h3>
      <GTItemPicker
        v-model="wrong"
        label="Link"
        search-label="Search pages"
        :suggestions="foundPages"
        @search="foundPages = matching(pages, $event)"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Read-only</h3>
      <GTItemPicker :model-value="lineUp" label="Line-up" multiple readonly />
    </section>
  </div>
</template>
