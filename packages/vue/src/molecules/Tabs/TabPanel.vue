<script setup lang="ts">
  import { computed, inject, watchEffect, type Ref } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import type { TabPanelProps } from './types';

  const props = defineProps<TabPanelProps>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-tabs`);

  const activeTab = inject<Ref<string>>(
    'gt-tabs-active',
    computed(() => ''),
  );
  const slideDirection = inject<Ref<'left' | 'right'>>(
    'gt-tabs-direction',
    computed(() => 'right'),
  );
  const isActive = computed(() => activeTab.value === props.id);

  const panels = inject<Set<string> | undefined>('gt-tabs-panels', undefined);
  watchEffect(onCleanup => {
    const { id } = props;
    panels?.add(id);
    onCleanup(() => panels?.delete(id));
  });

  // Gone at once: while it faded it would push the new panel, and the page
  // below, down by its own height.
  const leaveAtOnce = (_panel: Element, done: () => void) => done();
</script>

<template>
  <Transition :name="`${base}__slide-${slideDirection}`" @leave="leaveAtOnce">
    <div
      v-if="isActive"
      :key="id"
      :id="`panel-${id}`"
      :class="`${base}__panel`"
      role="tabpanel"
      :aria-labelledby="`tab-${id}`"
      tabindex="0"
    >
      <slot />
    </div>
  </Transition>
</template>
