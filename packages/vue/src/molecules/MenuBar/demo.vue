<script setup lang="ts">
  import { computed, ref } from 'vue';
  import GTMenuBar from './MenuBar.vue';
  import { GTIcon } from '../../atoms/Icon';
  import { GTStatusLamp } from '../../atoms/StatusLamp';
  import type { MenuBarMenu } from './types';
  import { bands } from '../../../../../fixtures/rockfaker';

  const lastAction = ref('');
  const showSidebar = ref(true);
  const showGrid = ref(false);

  const menus = computed<MenuBarMenu[]>(() => [
    {
      label: 'Fil',
      items: [
        { label: 'Ny', shortcut: '⌘N', shortcutLabel: 'Command N' },
        { label: `Åbn ${bands[0]!.name}` },
        { label: 'Gem', shortcut: '⌘S', shortcutLabel: 'Command S' },
        { separator: true },
        { label: 'Send', icon: 'send' },
        { label: 'Slet', danger: true },
      ],
    },
    {
      label: 'Redigér',
      items: [
        { label: 'Fortryd', shortcut: '⌘Z', shortcutLabel: 'Command Z' },
        { label: 'Gentag', disabled: true },
        { separator: true },
        { label: 'Kopiér', shortcut: '⌘C', shortcutLabel: 'Command C' },
      ],
    },
    {
      label: 'Vis',
      items: [
        {
          label: 'Sidepanel',
          checked: showSidebar.value,
          onSelect: () => (showSidebar.value = !showSidebar.value),
        },
        {
          label: 'Gitter',
          checked: showGrid.value,
          onSelect: () => (showGrid.value = !showGrid.value),
        },
        { separator: true },
        { label: 'Nulstil visning' },
      ],
    },
    {
      label: 'Hjælp',
      items: [
        {
          label: 'Vejledning',
          icon: 'help-circle',
          href: 'https://example.com/help',
          target: '_blank',
        },
      ],
    },
  ]);
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <GTMenuBar :menus="menus" @select="lastAction = $event.label">
        <template #start>
          <GTIcon name="layout-grid" size="sm" />
        </template>
        <template #end>
          <GTStatusLamp state="ok" label="Forbundet" size="sm" />
        </template>
      </GTMenuBar>
      <p v-if="lastAction" class="body-text-sm text-secondary mt-2">
        Sidst valgt: {{ lastAction }}
      </p>
    </section>
  </div>
</template>
