<script setup lang="ts">
  const mode = useThemeMode();
  const options = [
    { label: 'System', value: 'system' },
    { label: 'Light', value: 'light' },
    { label: 'Dark', value: 'dark' },
  ];
</script>

<template>
  <GTRadioGroup v-model="mode" label="Theme" :options="options" />
</template>
