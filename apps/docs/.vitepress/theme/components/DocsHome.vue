<script setup lang="ts">
  import { computed, ref, shallowRef, useTemplateRef } from 'vue';
  import { useData, withBase, type DefaultTheme } from 'vitepress';
  import { applyThemeTokens } from '../../../../../packages/vue/src/applyThemeToDOM';
  import GTAlert from '../../../../../packages/vue/src/molecules/Alert/Alert.vue';
  import GTBadge from '../../../../../packages/vue/src/atoms/Badge/Badge.vue';
  import GTButton from '../../../../../packages/vue/src/atoms/Button/Button.vue';
  import GTInput from '../../../../../packages/vue/src/atoms/Input/Input.vue';
  import GTToggle from '../../../../../packages/vue/src/atoms/Toggle/Toggle.vue';
  import PartOf from './PartOf.vue';

  // ── The try-it panel: real components, themed the way an app does it ─────
  const brands = [
    {
      name: 'Blue',
      primary: 'light-dark(#0059b3, #4dabf7)',
      dark: 'light-dark(#003a7a, #339af0)',
    },
    {
      name: 'Red',
      primary: 'light-dark(#c2304a, #f27a8c)',
      dark: 'light-dark(#9c2239, #e94560)',
    },
    {
      name: 'Green',
      primary: 'light-dark(#1f6f4a, #6fcf9f)',
      dark: 'light-dark(#155236, #4fb884)',
    },
  ];
  const brand = shallowRef(brands[0]);
  const panel = useTemplateRef<HTMLElement>('panel');
  const booking = ref('Fleetwood Mac');
  const reminders = ref(true);

  function choose(next: (typeof brands)[number]) {
    brand.value = next;
    if (!panel.value) return;
    applyThemeTokens(
      { colors: { primary: next.primary, primaryDark: next.dark } },
      panel.value,
    );
  }

  // ── The way in for each package ──────────────────────────────────────────
  const packages = [
    [
      'Vue',
      '/vue/installation',
      'Components, composables and a theme provider.',
    ],
    ['Nuxt', '/vue/nuxt', 'The Vue components, imported and themed for you.'],
    [
      'Plain CSS',
      '/web/colors',
      'Tokens, utilities and components as classes, for any framework.',
    ],
    ['Icons', '/icons/', 'Two sets of icons, one of them pixel drawn.'],
    [
      'Email',
      '/email/',
      'Blocks and templates in the same colours as the app.',
    ],
    [
      'React Native',
      '/react-native/colors',
      'Experimental. The theme and the first components.',
    ],
    [
      'MCP server',
      '/core/mcp',
      'Lets an AI assistant look up components and tokens.',
    ],
  ];

  // ── Every Vue component, read from the sidebar so none is forgotten ───────
  const { theme } = useData<DefaultTheme.Config>();
  const groups = computed(() =>
    (theme.value.sidebar as DefaultTheme.SidebarMulti)['/vue/'].filter(
      (group: DefaultTheme.SidebarItem) =>
        group.text === 'Components' || group.text === 'Forms',
    ),
  );
  const count = computed(() =>
    groups.value.reduce(
      (sum: number, group: DefaultTheme.SidebarItem) =>
        sum + (group.items?.length ?? 0),
      0,
    ),
  );
  const page = (link = '') =>
    withBase(link.endsWith('/') ? link : `${link}.html`);
</script>

<template>
  <main class="home">
    <section class="home__top">
      <div>
        <h1 class="home__title">Build it in your own brand</h1>
        <p class="home__lead">
          grundtone is an open source design system for Vue and Nuxt.
          {{ count }} accessible components, design tokens, icons and email
          blocks share one theme, and you can change that theme while the app
          runs.
        </p>
        <div class="home__actions">
          <GTButton as="a" size="lg" :href="page('/guide/welcome')">
            Get started
          </GTButton>
          <GTButton as="a" size="lg" variant="outlined" href="#components">
            Browse components
          </GTButton>
        </div>
        <pre
          class="home__install"
          tabindex="0"
        ><code>npm install @grundtone/vue @grundtone/design-system</code></pre>
      </div>

      <div ref="panel" class="home__panel">
        <div class="home__brands" role="group" aria-label="Brand colour">
          <button
            v-for="item in brands"
            :key="item.name"
            type="button"
            class="home__brand"
            :aria-pressed="item === brand"
            @click="choose(item)"
          >
            <span :style="{ background: item.primary }" />{{ item.name }}
          </button>
        </div>
        <GTAlert variant="info" heading="Try a colour">
          The panel is made of real components. One token changes them all.
        </GTAlert>
        <GTInput v-model="booking" label="Band" />
        <GTToggle v-model="reminders" label="Send a reminder" />
        <div class="home__row">
          <GTButton>Book the room</GTButton>
          <GTButton variant="outlined">Cancel</GTButton>
          <GTBadge variant="success" dot>Room is free</GTBadge>
        </div>
      </div>
    </section>

    <section aria-labelledby="home-packages">
      <h2 id="home-packages" class="home__heading">Start with what you use</h2>
      <ul class="home__packages">
        <li v-for="[name, link, text] in packages" :key="name">
          <a :href="page(link)">{{ name }}</a>
          <span>{{ text }}</span>
        </li>
      </ul>
    </section>

    <section id="components" aria-labelledby="home-components">
      <h2 id="home-components" class="home__heading">
        All {{ count }} Vue components
      </h2>
      <template v-for="group in groups" :key="group.text">
        <h3 class="home__group">{{ group.text }}</h3>
        <ul class="home__index">
          <li v-for="item in group.items" :key="item.link">
            <a :href="page(item.link)">{{ item.text }}</a>
          </li>
        </ul>
      </template>
    </section>

    <PartOf />
  </main>
</template>

<style scoped>
  .home {
    max-width: 75rem;
    margin: 0 auto;
    padding: 4rem 1.5rem 1rem;
  }

  .home section + section {
    margin-top: 5rem;
    scroll-margin-top: 5rem;
  }

  .home__top {
    display: grid;
    gap: 3rem;
    align-items: center;
  }

  .home__top > * {
    min-width: 0;
  }

  .home__title {
    max-width: 12ch;
    margin: 0;
    font-size: clamp(2.5rem, 6vw, 4rem);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }

  .home__lead {
    max-width: 34rem;
    margin: 1.25rem 0 0;
    font-size: 1.125rem;
    line-height: 1.6;
    color: var(--vp-c-text-2);
  }

  .home__actions,
  .home__row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
  }

  .home__actions {
    margin-top: 2rem;
  }

  .home__install {
    margin: 1.5rem 0 0;
    padding: 0.75rem 1rem;
    overflow-x: auto;
    border: 1px solid var(--vp-c-divider);
    border-radius: var(--radius-md);
    font-size: 0.875rem;
    background: var(--vp-c-bg-alt);
  }

  .home__panel {
    display: grid;
    gap: 1.25rem;
    padding: 1.5rem;
    border: 1px solid var(--vp-c-divider);
    border-radius: var(--radius-xl);
    background: var(--color-surface-raised);
  }

  .home__brands {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .home__brand {
    display: inline-flex;
    gap: 0.5rem;
    align-items: center;
    min-height: 2.25rem;
    padding: 0 0.875rem;
    border: 1px solid var(--color-border-medium);
    border-radius: var(--radius-full);
    font-size: 0.875rem;
    font-weight: 500;
  }

  .home__brand[aria-pressed='true'] {
    border-color: var(--color-text);
    box-shadow: inset 0 0 0 1px var(--color-text);
  }

  .home__brand span {
    width: 0.875rem;
    height: 0.875rem;
    border-radius: 50%;
  }

  .home__heading {
    margin: 0 0 1.5rem;
    font-size: 1.75rem;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  .home__packages,
  .home__index {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .home__packages > li,
  .home__index > li {
    margin: 0;
  }

  .home__packages {
    border-top: 1px solid var(--vp-c-divider);
  }

  .home__packages li {
    display: grid;
    gap: 0.25rem 2rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--vp-c-divider);
  }

  .home__packages a {
    font-size: 1.125rem;
    font-weight: 600;
  }

  .home__packages span {
    color: var(--vp-c-text-2);
  }

  .home__packages a,
  .home__index a {
    color: var(--vp-c-brand-1);
  }

  .home__packages a:hover,
  .home__index a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .home__group {
    margin: 2rem 0 0.75rem;
    font-size: 1rem;
    font-weight: 600;
  }

  .home__index {
    columns: 9rem;
    column-gap: 2rem;
  }

  .home__index a {
    display: block;
    padding: 0.25rem 0;
  }

  @media (min-width: 60rem) {
    .home__top {
      grid-template-columns: 1fr 1fr;
    }

    .home__packages li {
      grid-template-columns: 12rem 1fr;
      align-items: baseline;
    }
  }
</style>
