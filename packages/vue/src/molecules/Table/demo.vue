<script setup lang="ts">
  import { ref, useTemplateRef } from 'vue';
  import GTTable from './Table.vue';
  import { GTBadge } from '../../atoms/Badge';
  import { GTButton } from '../../atoms/Button';
  import { GTEmptyState } from '../EmptyState';
  import { GTOverflowMenu } from '../OverflowMenu';
  import type { TableColumn, TableEditEvent } from './types';
  import { people, places, venues } from '../../../../../fixtures/rockfaker';

  const columns: TableColumn[] = [
    { key: 'name', label: 'Navn', sortable: true },
    { key: 'role', label: 'Rolle' },
    { key: 'status', label: 'Status' },
    { key: 'salary', label: 'Løn', numeric: true, sortable: true },
  ];

  const rows = [
    {
      name: people[0].fullName,
      role: 'Designer',
      status: 'active',
      salary: 42000,
    },
    {
      name: people[1].fullName,
      role: 'Developer',
      status: 'active',
      salary: 48000,
    },
    {
      name: people[2].fullName,
      role: 'Manager',
      status: 'inactive',
      salary: 55000,
    },
    {
      name: people[3].fullName,
      role: 'Developer',
      status: 'active',
      salary: 46000,
    },
  ];

  const navTable = useTemplateRef('navTable');
  type NavRow = Record<string, unknown>;
  const movesOf = (row: NavRow) => {
    const index = navRows.value.indexOf(row);
    return [
      { label: 'Move up', value: '-1', disabled: index === 0 },
      {
        label: 'Move down',
        value: '1',
        disabled: index === navRows.value.length - 1,
      },
    ];
  };
  function onMove(row: NavRow, delta: number) {
    const index = navRows.value.indexOf(row);
    navTable.value?.move(index, index + delta);
  }

  const navColumns: TableColumn[] = [
    { key: 'label', label: 'Item' },
    { key: 'type', label: 'Type' },
    { key: 'menu', label: 'Actions', labelHidden: true, width: '4rem' },
  ];
  const navRows = ref<Record<string, unknown>[]>([
    ...places.slice(0, 2).map((p, i) => ({
      id: `place-${i}`,
      label: p.name,
      type: 'Place',
    })),
    ...venues.slice(0, 2).map((v, i) => ({
      id: `venue-${i}`,
      label: v.name,
      type: 'Venue',
    })),
  ]);

  const selectedRows = ref<number[]>([]);

  const loading = ref(true);

  const editColumns: TableColumn[] = [
    { key: 'name', label: 'Navn', editable: true },
    { key: 'role', label: 'Rolle', editable: true },
    { key: 'salary', label: 'Løn', numeric: true },
  ];
  const editRows = ref<Record<string, unknown>[]>(rows.map(r => ({ ...r })));

  function onEdit(e: TableEditEvent) {
    const value = String(e.value).trim();
    if (!value) {
      e.fail('Feltet må ikke være tomt');
      return;
    }
    editRows.value[e.rowIndex] = { ...e.row, [e.column.key]: value };
  }

  const statusVariant = (s: string) => (s === 'active' ? 'success' : 'neutral');
  const statusLabel = (s: string) => (s === 'active' ? 'Aktiv' : 'Inaktiv');
</script>

<template>
  <div class="flex flex-col gap-6">
    <div>
      <h4>Default</h4>
      <GTTable :columns="columns" :rows="rows" caption="Medarbejdere" />
    </div>

    <div>
      <h4>Borderless</h4>
      <GTTable
        :columns="columns"
        :rows="rows"
        variant="borderless"
        caption="Medarbejdere (borderless)"
      />
    </div>

    <div>
      <h4>Zebra</h4>
      <GTTable
        :columns="columns"
        :rows="rows"
        striped
        caption="Medarbejdere (zebra)"
      />
    </div>

    <div>
      <h4>Compact</h4>
      <GTTable
        :columns="columns"
        :rows="rows"
        density="compact"
        caption="Medarbejdere (compact)"
      />
    </div>

    <div>
      <h4>Sortable (interactive)</h4>
      <GTTable :columns="columns" :rows="rows" caption="Sortable table" />
    </div>

    <div>
      <h4>Selectable (interactive)</h4>
      <GTTable
        v-model="selectedRows"
        :columns="columns"
        :rows="rows"
        selectable
        caption="Selectable table"
      />
      <p class="text-sm text-secondary mt-1">
        Valgte: {{ selectedRows.length }} rækker
      </p>
    </div>

    <div>
      <h4>Reorderable rows, moves in a menu under a hidden header</h4>
      <GTTable
        ref="navTable"
        v-model:rows="navRows"
        :columns="navColumns"
        reorderable
        hide-moves
        arrow-keys
        handle-label="Reorder: drag, or use the up and down arrows"
        responsive
        caption="Navigation items"
      >
        <template #cell-menu="{ row }">
          <GTOverflowMenu
            :items="movesOf(row)"
            :aria-label="`Move ${row.label}`"
            @select="onMove(row, Number($event.value))"
          />
        </template>
      </GTTable>
    </div>

    <div>
      <h4>Something under the rows</h4>
      <GTTable
        :columns="columns"
        :rows="rows"
        caption="Members"
        responsive
        fit-labels
      >
        <template #footer>
          <span>4 of 12 members</span>
          <GTButton size="sm" variant="outlined">Show more</GTButton>
        </template>
      </GTTable>
    </div>

    <div>
      <h4>Loading</h4>
      <GTButton size="sm" variant="secondary" @click="loading = !loading">
        {{ loading ? 'Vis data' : 'Indlæs igen' }}
      </GTButton>
      <GTTable
        :columns="columns"
        :rows="rows"
        :loading="loading"
        :skeleton-rows="4"
        caption="Medarbejdere (loading)"
      />
    </div>

    <div>
      <h4>Empty</h4>
      <GTTable :columns="columns" :rows="[]" caption="Ingen medarbejdere">
        <template #empty>
          <GTEmptyState
            title="Ingen medarbejdere endnu"
            text="Inviter den første, så vises de her."
            :heading-level="5"
          >
            <GTButton size="sm">Inviter</GTButton>
          </GTEmptyState>
        </template>
      </GTTable>
    </div>

    <div>
      <h4>Editable cells (click, Enter or F2)</h4>
      <GTTable
        :columns="editColumns"
        :rows="editRows"
        caption="Redigerbare medarbejdere"
        @edit="onEdit"
      />
      <p class="text-sm text-secondary mt-1">
        Tøm et felt og tryk Enter for at se en fejl.
      </p>
    </div>

    <div>
      <h4>Custom cell slot with Badge</h4>
      <GTTable :columns="columns" :rows="rows" caption="Custom cell demo">
        <template #cell-status="{ value }">
          <GTBadge :variant="statusVariant(value as string)" size="sm" dot>
            {{ statusLabel(value as string) }}
          </GTBadge>
        </template>
        <template #cell-salary="{ value }">
          {{ (value as number).toLocaleString('da-DK') }} kr
        </template>
      </GTTable>
    </div>
  </div>
</template>
