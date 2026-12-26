<script setup lang="ts">
  import { COMPOSABLE_NAMES } from '../../../packages/nuxt/src/registrations';
  import signupSource from '../components/demo/SignupForm.vue?raw';
  import { componentCount, docsPage } from '../lib/components';
  import { NUXT_DESCRIPTION, NUXT_TITLE, pageSeo } from '../lib/seo';

  useHead({
    title: NUXT_TITLE,
    ...pageSeo({
      path: '/nuxt',
      title: NUXT_TITLE,
      description: NUXT_DESCRIPTION,
    }),
  });

  const config = `// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
});`;
  const theme = `// nuxt.config.ts
import { createTheme } from '@grundtone/core';

export default defineNuxtConfig({
  modules: ['@grundtone/nuxt'],
  grundtone: {
    theme: createTheme({
      light: { primary: '#1f6f4a' },
      dark: { primary: '#6fcf9f' },
    }),
  },
});`;
  const mode = `<script setup>
const mode = useThemeMode();
${'<'}/script>

<template>
  <GTRadioGroup
    v-model="mode"
    label="Theme"
    :options="[
      { label: 'System', value: 'system' },
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
    ]"
  />
</template>`;
</script>

<template>
  <div>
    <GTHero align="left">
      <template #eyebrow>
        <GTBadge variant="neutral">Nuxt module</GTBadge>
        <GTBadge variant="neutral">MIT license</GTBadge>
        <GTBadge variant="neutral">a part of 30blackbirds</GTBadge>
      </template>
      <template #title>A design system for Nuxt in one line</template>
      <template #subtitle>
        Add the module and use the components. Imports, styles and fonts are
        taken care of, and pages are rendered on the server. This site is built
        with it.
      </template>
      <template #actions>
        <GTButton as="a" size="lg" :href="docsPage('vue/nuxt')">
          Read the setup guide
        </GTButton>
        <GTButton as="a" size="lg" variant="outlined" href="/vue">
          Try the components
        </GTButton>
      </template>
    </GTHero>

    <section class="section" aria-labelledby="start-heading">
      <h2 id="start-heading">Set it up</h2>
      <div class="codes">
        <GTCodeBlock label="1. Install" code="npm install -D @grundtone/nuxt" />
        <GTCodeBlock label="2. Add the module" :code="config" />
      </div>
    </section>

    <section class="section" aria-labelledby="example-heading">
      <h2 id="example-heading">A form without a single import</h2>
      <p class="section__lead">
        The code is the file this form runs from. Leave the field empty, or
        write something that is not an address, and submit.
      </p>
      <div class="showcase showcase--even">
        <div class="demo__stage"><DemoSignupForm /></div>
        <GTCodeBlock label="SignupForm.vue" :code="signupSource" />
      </div>
    </section>

    <section class="section" aria-labelledby="imports-heading">
      <h2 id="imports-heading">What the module does for you</h2>
      <GTSummaryList>
        <GTSummaryItem label="Components">
          All {{ componentCount }} and their parts, under the prefix
          <code>GT</code> or one you choose. Only those you use end up in your
          bundle.
        </GTSummaryItem>
        <GTSummaryItem label="Composables">
          <code v-for="name in COMPOSABLE_NAMES" :key="name" class="inlinecode">
            {{ name }}
          </code>
        </GTSummaryItem>
        <GTSummaryItem label="Validators">
          For form fields: <code>required</code>, <code>email</code>,
          <code>minLength</code>, <code>pattern</code> and more.
        </GTSummaryItem>
        <GTSummaryItem label="Styles">
          The component styles, the design tokens and the self-hosted fonts.
        </GTSummaryItem>
        <GTSummaryItem label="SCSS">
          <code>tokens.space('md')</code> and the other token functions work in
          your own styles.
        </GTSummaryItem>
      </GTSummaryList>
    </section>

    <section class="section" aria-labelledby="theme-heading">
      <h2 id="theme-heading">Your colours, light and dark</h2>
      <p class="section__lead">
        Give the module a theme and it follows the visitor's system setting.
        <code>useThemeMode()</code> lets people choose for themselves. The
        choice is kept in a cookie, so the server can render the right mode.
      </p>
      <div class="showcase showcase--even">
        <GTCodeBlock label="Your theme" :code="theme" />
        <GTCodeBlock label="Light, dark or system" :code="mode" />
      </div>
    </section>

    <PageLinks
      :links="[
        {
          href: '/vue',
          title: 'grundtone for Vue',
          text: 'Try the components, and see the list of all of them.',
        },
        {
          href: '/themes',
          title: 'Themes',
          text: 'Build your own and see which tokens it changes.',
        },
        {
          href: docsPage('vue/nuxt'),
          title: 'Module options',
          text: 'Prefix, dialogs, theme mode and static hosting.',
        },
      ]"
    />
    <GTToastContainer position="bottom-center" />
  </div>
</template>
