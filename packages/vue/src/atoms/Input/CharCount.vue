<script setup lang="ts">
  // The count under a text field. Not exported.
  import { onScopeDispose, ref, watch } from 'vue';

  const props = defineProps<{ text: string; over: boolean; base: string }>();

  // Screen readers get the count when the typing pauses, not at every key.
  const PAUSE = 1000;
  const spoken = ref(props.text);
  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(
    () => props.text,
    text => {
      clearTimeout(timer);
      timer = setTimeout(() => (spoken.value = text), PAUSE);
    },
  );
  onScopeDispose(() => clearTimeout(timer));
</script>

<template>
  <!-- Relative: holds the hidden text. -->
  <div style="position: relative">
    <p
      :class="[`${base}-count`, { [`${base}-count--over`]: over }]"
      aria-hidden="true"
    >
      {{ text }}
    </p>
    <span class="sr-only" role="status">{{ spoken }}</span>
  </div>
</template>
