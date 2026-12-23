<script setup lang="ts">
  import { ref } from 'vue';
  import GTTreeView from './TreeView.vue';
  import { GTBadge } from '../../atoms/Badge';
  import { GTOverflowMenu, type OverflowMenuItem } from '../OverflowMenu';
  import type { TreeId, TreeNode } from './types';
  import { bands, venues } from '../../../../../fixtures/rockfaker';

  const pinned = new Set<TreeId>(['readme']);

  const items: TreeNode[] = [
    {
      id: 'bands',
      label: 'Bands',
      icon: 'folder',
      badge: bands.length,
      children: bands.map((band, i) => ({
        id: `band-${i}`,
        label: band.name,
        icon: 'folder',
        children: [
          { id: `band-${i}-bio`, label: 'bio.md', icon: 'file-text' },
          {
            id: `band-${i}-setlist`,
            label: 'setlist.md',
            icon: 'file-text',
            modified: i === 0,
          },
        ],
      })),
    },
    {
      id: 'venues',
      label: 'Venues',
      icon: 'folder',
      badge: venues.length,
      children: venues.map((venue, i) => ({
        id: `venue-${i}`,
        label: `${venue.name}.md`,
        icon: 'file-text',
        modified: i === 1,
      })),
    },
    { id: 'readme', label: 'README.md', icon: 'file' },
  ];

  const expanded = ref<TreeId[]>(['bands', 'band-0']);
  const selected = ref<TreeId | null>('band-0-setlist');
  const log = ref('');

  const actions: OverflowMenuItem[] = [
    { label: 'Rename', value: 'rename' },
    { label: 'Duplicate', value: 'duplicate' },
    { label: 'Delete', value: 'delete', danger: true },
  ];
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Files with markers and row actions</h3>
      <p>
        Selected: <code>{{ selected ?? 'none' }}</code>. {{ log }}
      </p>
      <div style="max-inline-size: 22rem">
        <GTTreeView
          v-model:expanded="expanded"
          v-model:selected="selected"
          :items="items"
          label="Project files"
          @toggle="
            (node, open) =>
              (log = `${open ? 'Opened' : 'Closed'} ${node.label}`)
          "
        >
          <template #marker="{ node }">
            <GTBadge v-if="pinned.has(node.id)" size="sm" variant="neutral"
              >Pinned</GTBadge
            >
          </template>
          <template #actions="{ node }">
            <GTOverflowMenu
              :aria-label="`Actions for ${node.label}`"
              :items="actions"
              @select="log = `${$event.label} ${node.label}`"
            />
          </template>
        </GTTreeView>
      </div>
    </section>
  </div>
</template>
