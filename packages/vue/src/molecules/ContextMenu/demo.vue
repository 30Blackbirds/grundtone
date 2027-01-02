<script setup lang="ts">
  import { ref } from 'vue';
  import { bands } from '../../../../../fixtures/rockfaker';
  import GTContextMenu from './ContextMenu.vue';

  const last = ref('');
  const groups = [
    {
      items: [
        { label: 'Rename', value: 'rename', icon: 'pencil', hint: 'F2' },
        { label: 'Copy', value: 'copy', icon: 'copy', hint: '⌘C' },
      ],
    },
    {
      items: [
        { label: 'Delete', value: 'delete', icon: 'trash', danger: true },
      ],
    },
  ];

  const band = ref('');
  const onOpen = (target: HTMLElement) => {
    band.value = target.closest('li')?.textContent?.trim() ?? '';
  };
  const box =
    'padding: 2rem; border: 1px dashed var(--color-border-medium); border-radius: var(--radius-md); text-align: center';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Around one thing</h3>
      <GTContextMenu :groups="groups" @select="last = $event.label">
        <div :style="box" tabindex="0" role="group" aria-label="A file">
          Right-click here, or hold a finger on it
        </div>
      </GTContextMenu>
      <p v-if="last" role="status">{{ last }}</p>
    </section>

    <section class="gt-demo__section">
      <h3>One menu for a whole list</h3>
      <GTContextMenu
        :items="[
          { label: `Open ${band}`, value: 'open', icon: 'file' },
          { label: `Delete ${band}`, value: 'delete', danger: true },
        ]"
        :aria-label="`Actions for ${band}`"
        @open="onOpen"
      >
        <ul>
          <li v-for="b in bands" :key="b.name">
            <a href="#" @click.prevent>{{ b.name }}</a>
          </li>
        </ul>
      </GTContextMenu>
    </section>
  </div>
</template>
