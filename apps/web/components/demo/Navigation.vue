<script setup lang="ts">
  const step = ref(1);
  const tab = ref('setlist');
  const page = ref(2);
</script>

<template>
  <div class="demo__column">
    <GTStepper
      v-model:active-step="step"
      all-clickable
      :steps="[{ label: 'Band' }, { label: 'Date' }, { label: 'Confirm' }]"
    />
    <GTTabs
      v-model="tab"
      variant="segment"
      aria-label="Concert"
      :tabs="[
        { id: 'setlist', label: 'Setlist' },
        { id: 'crew', label: 'Crew' },
      ]"
    >
      <GTTabPanel id="setlist">Use the arrow keys to change tab.</GTTabPanel>
      <GTTabPanel id="crew">Home and End work too.</GTTabPanel>
    </GTTabs>
    <GTPagination v-model:page="page" :page-size="10" :total="48" show-pages />
  </div>
</template>
