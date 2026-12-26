<script setup lang="ts">
  import { themes } from '../lib/themes';

  const { active, select } = useSiteTheme();
</script>

<template>
  <div class="themesw__row" role="group" aria-label="Switch brand theme">
    <button
      v-for="(entry, key) in themes"
      :key="key"
      type="button"
      class="themesw__pill"
      :class="{ 'themesw__pill--on': active === key }"
      :aria-pressed="active === key"
      @click="select(key)"
    >
      {{ entry.label }}
    </button>
    <slot />
  </div>
</template>
