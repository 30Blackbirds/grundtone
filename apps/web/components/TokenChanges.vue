<script setup lang="ts">
  import { tokenChanges, type SiteTheme } from '../lib/themes';

  const props = defineProps<{ entry: SiteTheme }>();

  const groups = computed(() => tokenChanges(props.entry));
  const count = computed(() =>
    groups.value.reduce((sum, group) => sum + group.changes.length, 0),
  );
</script>

<template>
  <section class="tokendiff" aria-labelledby="tokendiff-heading">
    <h2 id="tokendiff-heading" class="tokendiff__heading">
      <template v-if="count">
        {{ count }} tokens make {{ entry.label }}
      </template>
      <template v-else>The tokens behind each theme</template>
    </h2>
    <p class="tokendiff__lead">
      <template v-if="count">
        These are the values that differ from grundtone light. Everything else
        is inherited.
      </template>
      <template v-else>
        This is grundtone as it ships. Choose another theme to see which tokens
        it changes.
      </template>
      <template v-if="entry.windows">
        Two things go beyond the theme object: the spacing of the desk dots and
        title bar stripes is set as plain CSS variables, and the cards use
        <code>variant="window"</code>.
      </template>
    </p>

    <div v-for="group in groups" :key="group.label">
      <h3 class="tokendiff__group">
        {{ group.label }} ({{ group.changes.length }})
      </h3>
      <ul class="tokendiff__list">
        <li
          v-for="change in group.changes"
          :key="change.name"
          class="tokendiff__item"
        >
          <span
            v-if="group.colors"
            class="tokendiff__swatches"
            aria-hidden="true"
          >
            <span :style="{ background: change.from }" />
            <span :style="{ background: change.to }" />
          </span>
          <span class="tokendiff__text">
            <code class="tokendiff__name">{{ change.name }}</code>
            <span class="tokendiff__values">
              {{ change.from ?? 'not set' }} → <strong>{{ change.to }}</strong>
            </span>
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>
