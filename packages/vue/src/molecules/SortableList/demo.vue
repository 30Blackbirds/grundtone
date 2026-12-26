<script setup lang="ts">
  import { ref, useTemplateRef } from 'vue';
  import { slugify } from '@grundtone/utils';
  import GTSortableList from './SortableList.vue';
  import { GTIcon } from '../../atoms/Icon';
  import { GTToggle } from '../../atoms/Toggle';
  import { GTOverflowMenu, type OverflowMenuItem } from '../OverflowMenu';
  import type { SortableReorderDetail } from './types';
  import { bands, places, venues } from '../../../../../fixtures/rockfaker';

  interface NavItem extends Record<string, unknown> {
    id: string;
    label: string;
    href: string;
  }

  const nav = ref<NavItem[]>(
    [...places, ...venues].map(({ name }) => ({
      id: slugify(name),
      label: name,
      href: `/${slugify(name)}`,
    })),
  );

  const lastMove = ref('');
  function onReorder({ item, from, to }: SortableReorderDetail<NavItem>) {
    lastMove.value = `${item.label}: ${from + 1} → ${to + 1}`;
  }

  const line = ref(
    bands.slice(0, 4).map(({ name }) => ({ id: slugify(name), label: name })),
  );
  const selected = ref(line.value[1].id);
  const lineUp = useTemplateRef('lineUp');
  const editable = ref(true);

  function onSelect({ value }: OverflowMenuItem, target: NavItem) {
    if (value === 'remove')
      nav.value = nav.value.filter(item => item.id !== target.id);
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <GTSortableList
        v-model="nav"
        aria-label="Main navigation items"
        @reorder="onReorder"
      >
        <template #item="{ item }">
          <span class="gt-demo-sortable__label">{{ item.label }}</span>
          <span class="gt-demo-sortable__href">Links to {{ item.href }}</span>
        </template>
        <template #actions="{ item }">
          <GTOverflowMenu
            :items="[
              { label: 'Edit', value: 'edit', icon: 'pencil' },
              { label: 'Remove', value: 'remove', icon: 'trash', danger: true },
            ]"
            @select="onSelect($event, item)"
          >
            <template #trigger>
              <GTIcon
                name="more-horizontal"
                size="sm"
                :label="`More for ${item.label}`"
              />
            </template>
          </GTOverflowMenu>
        </template>
      </GTSortableList>
      <p v-if="lastMove" class="body-text-sm text-secondary mt-2">
        Last move: {{ lastMove }}
      </p>
    </section>

    <section class="gt-demo__section">
      <h3>Selected row, moves in a menu</h3>
      <GTToggle v-model="editable" label="The order can be changed" />
      <GTSortableList
        ref="lineUp"
        v-model="line"
        :selected="selected"
        :disabled="!editable"
        hide-disabled
        hide-moves
        arrow-keys
        aria-label="Line-up"
        handle-label="Reorder: drag, or use the up and down arrows"
      >
        <template #item="{ item, selected: current }">
          <button
            type="button"
            class="gt-demo-sortable__pick"
            :aria-current="current || undefined"
            @click="selected = item.id"
          >
            {{ item.label }}
          </button>
        </template>
        <template v-if="editable" #actions="{ item, index }">
          <GTOverflowMenu
            :items="[
              { label: 'Move up', value: '-1', disabled: index === 0 },
              {
                label: 'Move down',
                value: '1',
                disabled: index === line.length - 1,
              },
            ]"
            :aria-label="`Move ${item.label}`"
            @select="lineUp?.move(index, index + Number($event.value))"
          />
        </template>
      </GTSortableList>
    </section>
  </div>
</template>

<style lang="scss" scoped>
  .gt-demo-sortable__label {
    display: block;
    font-weight: tokens.font-weight('medium');
  }

  .gt-demo-sortable__pick {
    width: 100%;
    min-height: 2rem;
    padding: 0;
    color: inherit;
    font: inherit;
    text-align: start;
    background: none;
    border: 0;
    cursor: pointer;
  }

  .gt-demo-sortable__href {
    display: block;
    color: tokens.color('text-secondary');
    font-size: tokens.font-size('sm');
  }
</style>
