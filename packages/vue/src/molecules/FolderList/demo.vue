<script setup lang="ts">
  import { ref } from 'vue';
  import GTFolderList from './FolderList.vue';
  import { GTOverflowMenu } from '../OverflowMenu';
  import { GTMediaGrid } from '../MediaGrid';
  import type { MediaId, MediaItem } from '../MediaGrid/types';
  import type { FolderDropDetail, FolderItem } from './types';

  const folders = ref<FolderItem[]>([
    { id: 'photos', name: 'Photos', count: 2 },
    { id: 'docs', name: 'Documents', count: 1 },
    { id: 'archive', name: 'Archive', count: 0 },
  ]);
  const current = ref<MediaId | null>(null);
  const selected = ref<MediaId[]>([]);
  const log = ref('');

  const files: MediaItem[] = [
    { id: 'one', name: 'one.jpg', meta: 'Photos' },
    { id: 'two', name: 'two.jpg', meta: 'Photos' },
    { id: 'three', name: 'three.pdf', meta: 'Documents' },
  ];

  function onDrop({ folderId, payload }: FolderDropDetail) {
    log.value = `Moved ${payload.ids.join(', ')} to ${folderId ?? 'All'}`;
  }

  function onAction(folder: FolderItem, action: { value?: string }) {
    log.value = `${action.value} ${folder.name}`;
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Folders with actions and drop targets</h3>
      <p>Drag tiles onto a folder. {{ log }}</p>
      <div class="flex gap-4">
        <div style="inline-size: 16rem">
          <GTFolderList
            :items="folders"
            :current="current"
            :all-count="3"
            @select="current = $event"
            @drop="onDrop"
          >
            <template #actions="{ item }">
              <GTOverflowMenu
                :aria-label="`Actions for ${item.name}`"
                :items="[
                  { label: 'Rename', value: 'rename' },
                  { label: 'Delete', value: 'delete', danger: true },
                ]"
                @select="onAction(item, $event)"
              />
            </template>
          </GTFolderList>
        </div>
        <div style="flex: 1">
          <GTMediaGrid
            v-model:selected="selected"
            :items="files"
            multiple
            label="Files"
          />
        </div>
      </div>
    </section>
  </div>
</template>
