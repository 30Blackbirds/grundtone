<script setup lang="ts">
  import { ref } from 'vue';
  import GTDropZone from './DropZone.vue';
  import { GTButton } from '../Button';
  import { formatBytes } from '@grundtone/utils';

  const files = ref<File[]>([]);
  const rejected = ref<string[]>([]);
  const input = ref<HTMLInputElement | null>(null);

  function add(list: File[]) {
    files.value = [...files.value, ...list];
  }

  function onPick(e: Event) {
    add(Array.from((e.target as HTMLInputElement).files ?? []));
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Drop images anywhere on the panel</h3>
      <GTDropZone
        accept="image/*"
        style="padding: 1.5rem; border: 1px solid var(--color-border-medium)"
        @files="add"
        @rejected="list => (rejected = list.map(f => f.name))"
      >
        <template #default="{ dragging }">
          <p>{{ dragging ? 'Drop to add' : 'Images for the gallery' }}</p>
          <!-- The button is the main way in; dropping is a shortcut. -->
          <GTButton variant="secondary" @click="input?.click()">
            Choose images
          </GTButton>
          <input
            ref="input"
            type="file"
            accept="image/*"
            multiple
            hidden
            @change="onPick"
          />
          <ul>
            <li v-for="f in files" :key="f.name + f.size">
              {{ f.name }} ({{ formatBytes(f.size) }})
            </li>
          </ul>
          <p v-if="rejected.length">Not an image: {{ rejected.join(', ') }}</p>
        </template>
      </GTDropZone>
    </section>
  </div>
</template>
