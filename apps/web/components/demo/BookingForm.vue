<script setup lang="ts">
  import { venues } from '../../../../fixtures/rockfaker';

  const venue = ref('');
  const date = ref('');
  const access = ref('band');
  const extras = ref(['drums']);
  const reminder = ref(true);
  const volume = ref(60);
  const options = venues.map(({ name }) => ({ value: name, label: name }));
</script>

<template>
  <div class="demo__fields">
    <GTSelect
      v-model="venue"
      label="Venue"
      placeholder="Choose a venue"
      :options="options"
    />
    <GTDatePicker v-model="date" label="Date" />
    <GTRadioGroup
      v-model="access"
      label="Who can see it"
      :options="[
        { value: 'band', label: 'The band' },
        { value: 'all', label: 'Everyone' },
      ]"
    />
    <GTCheckboxGroup
      v-model="extras"
      label="Extras"
      :options="[
        { value: 'drums', label: 'Drum kit' },
        { value: 'pa', label: 'PA system' },
      ]"
    />
    <GTSlider v-model="volume" label="Volume limit" show-value />
    <GTToggle v-model="reminder" label="Send a reminder" />
  </div>
</template>
