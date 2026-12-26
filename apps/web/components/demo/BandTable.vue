<script setup lang="ts">
  import { bands } from '../../../../fixtures/rockfaker';

  const rows = ref(
    bands.map((band, index) => ({
      id: band.name,
      name: band.name,
      genre: band.genre,
      formed: band.formedYear,
      status: index === 1 ? 'Pending' : 'Confirmed',
    })),
  );
  const selected = ref<number[]>([]);
  const columns = [
    { key: 'name', label: 'Band', sortable: true },
    { key: 'genre', label: 'Genre', sortable: true },
    { key: 'formed', label: 'Formed', numeric: true, sortable: true },
    { key: 'status', label: 'Status' },
  ];
</script>

<template>
  <GTTable
    v-model="selected"
    :columns="columns"
    :rows="rows"
    caption="Bands on the bill"
    selectable
    responsive
  >
    <template #cell-status="{ value }">
      <GTBadge :variant="value === 'Pending' ? 'warning' : 'success'" dot>
        {{ value }}
      </GTBadge>
    </template>
  </GTTable>
</template>
