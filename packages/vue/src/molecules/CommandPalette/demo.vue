<script setup lang="ts">
  import { computed, ref } from 'vue';
  import GTCommandPalette from './CommandPalette.vue';
  import { useCommandPaletteShortcut } from './useCommandPaletteShortcut';
  import { GTButton } from '../../atoms/Button';
  import { GTBadge } from '../../atoms/Badge';
  import { GTKbd } from '../../atoms/Kbd';
  import type { CommandPaletteGroup, CommandPaletteItem } from './types';

  const open = ref(false);
  const chosen = ref('');
  useCommandPaletteShortcut(open);

  const groups: CommandPaletteGroup[] = [
    {
      label: 'Sider',
      items: [
        { id: 'home', title: 'Forside', icon: 'home' },
        {
          id: 'calendar',
          title: 'Kalender',
          detail: 'Bookinger og forespørgsler',
          icon: 'calendar',
        },
        { id: 'people', title: 'Personer', icon: 'users' },
        {
          id: 'archive',
          title: 'Arkiv',
          detail: 'Kommer snart',
          icon: 'folder',
          disabled: true,
        },
      ],
    },
    {
      label: 'Handlinger',
      items: [
        { id: 'new', title: 'Ny booking' },
        { id: 'settings', title: 'Indstillinger', icon: 'settings' },
      ],
    },
  ];

  // Caller-side filtering with a simulated request.
  const remoteOpen = ref(false);
  const remoteQuery = ref('');
  const loading = ref(false);
  const remoteGroups = ref<CommandPaletteGroup[]>([]);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const all = groups.flatMap(g => g.items);

  function search(q: string) {
    remoteQuery.value = q;
    loading.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const hits = all.filter(i =>
        i.title.toLowerCase().startsWith(q.trim().toLowerCase()),
      );
      remoteGroups.value = hits.length
        ? [{ label: 'Resultater', items: hits }]
        : [];
      loading.value = false;
    }, 400);
  }

  const status = computed(() => (id: string) => (id === 'calendar' ? '2' : ''));

  function onSelect(item: CommandPaletteItem) {
    chosen.value = item.title;
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Built-in filter, global shortcut</h3>
      <p>
        <GTButton size="sm" @click="open = true">Åbn kommandoer</GTButton>
        eller tryk <GTKbd keys="mod+k" />
      </p>
      <p v-if="chosen">Sidst valgt: {{ chosen }}</p>
      <GTCommandPalette
        v-model:open="open"
        :groups="groups"
        variant="window"
        @select="onSelect"
      >
        <template #item-trailing="{ item }">
          <GTBadge v-if="status(item.id)" size="sm" variant="info">{{
            status(item.id)
          }}</GTBadge>
        </template>
      </GTCommandPalette>
    </section>

    <section class="gt-demo__section">
      <h3>Caller filters (filter=false, loading)</h3>
      <GTButton size="sm" @click="remoteOpen = true">Åbn søgning</GTButton>
      <GTCommandPalette
        v-model:open="remoteOpen"
        :query="remoteQuery"
        :groups="remoteGroups"
        :filter="false"
        :loading="loading"
        title="Søg"
        @update:query="search"
        @select="onSelect"
      />
    </section>
  </div>
</template>
