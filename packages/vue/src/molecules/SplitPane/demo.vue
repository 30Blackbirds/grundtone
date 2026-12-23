<script setup lang="ts">
  import { ref } from 'vue';
  import GTSplitPane from './SplitPane.vue';
  import { bands, venues } from '../../../../../fixtures/rockfaker';

  const size = ref(30);
  const collapsed = ref(false);
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Side by side</h3>
      <p>
        Drag the divider, or focus it and use the arrow keys, Home, End and
        Enter. Double-click resets. Size: {{ size }}%{{
          collapsed ? ' (collapsed)' : ''
        }}
      </p>
      <GTSplitPane
        v-model:size="size"
        v-model:collapsed="collapsed"
        class="gt-split-pane-demo"
        :default-size="30"
        :min="15"
        :max="70"
        collapsible
        :stack-below="480"
        label="Resize sidebar"
      >
        <template #start>
          <ul class="gt-split-pane-demo__list">
            <li v-for="band in bands" :key="band.name">{{ band.name }}</li>
          </ul>
        </template>
        <template #end>
          <div class="gt-split-pane-demo__body">
            <h4>{{ bands[0]!.name }}</h4>
            <p>
              {{ bands[0]!.genre }} from {{ bands[0]!.city }}, formed
              {{ bands[0]!.formedYear }}.
            </p>
          </div>
        </template>
      </GTSplitPane>
    </section>

    <section class="gt-demo__section">
      <h3>One above the other, in pixels, remembered</h3>
      <GTSplitPane
        class="gt-split-pane-demo gt-split-pane-demo--tall"
        orientation="vertical"
        unit="px"
        :default-size="140"
        :min="80"
        :end-min="80"
        persist-key="gt-docs-split-pane"
        label="Resize preview"
      >
        <template #start>
          <div class="gt-split-pane-demo__body">
            <h4>Venues</h4>
            <p>{{ venues.map(v => v.name).join(', ') }}</p>
          </div>
        </template>
        <template #end>
          <div class="gt-split-pane-demo__body">
            <p>Preview</p>
          </div>
        </template>
      </GTSplitPane>
    </section>
  </div>
</template>

<style lang="scss">
  .gt-split-pane-demo {
    block-size: 14rem;
    border: 1px solid tokens.color('border-medium');
    border-radius: tokens.radius('md');

    &--tall {
      block-size: 20rem;
    }

    // Stacked on a narrow screen: let the panes flow instead of sharing 14rem.
    &.gt-split-pane--stacked {
      block-size: auto;
    }

    & &__list,
    & &__body {
      margin: 0;
      padding: tokens.space('md');
    }

    & &__list {
      list-style: none;
    }
  }
</style>
