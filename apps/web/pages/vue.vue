<script setup lang="ts">
  import { iconRegistry } from '@grundtone/icons';
  import { componentCount, componentGroups, docsPage } from '../lib/components';
  import { pageSeo, VUE_DESCRIPTION, VUE_TITLE } from '../lib/seo';

  useHead({
    title: VUE_TITLE,
    ...pageSeo({
      path: '/vue',
      title: VUE_TITLE,
      description: VUE_DESCRIPTION,
    }),
  });

  // The icons of the tree view. Provided here, so only this page loads them.
  provide(GT_ICON_REGISTRY_KEY, iconRegistry);

  const install =
    'npm install @grundtone/vue @grundtone/design-system @grundtone/core';
  const setup = `// main.ts
import '@grundtone/vue/dist/style.css';
import '@grundtone/design-system/fonts.css';`;
  const use = `<script setup>
import { GTButton } from '@grundtone/vue';
${'<'}/script>

<template>
  <GTButton variant="primary">Book the venue</GTButton>
</template>`;
</script>

<template>
  <div>
    <GTHero align="left">
      <template #eyebrow>
        <GTBadge variant="neutral">Vue 3</GTBadge>
        <GTBadge variant="neutral">MIT license</GTBadge>
        <GTBadge variant="neutral">a part of 30blackbirds</GTBadge>
      </template>
      <template #title>The Vue design system you can rebrand live</template>
      <template #subtitle>
        {{ componentCount }} Vue components on one set of design tokens. Try
        them below, switch the theme and see every one of them follow.
      </template>
      <template #actions>
        <GTButton as="a" size="lg" :href="docsPage('vue/installation')">
          Install it
        </GTButton>
        <GTButton as="a" size="lg" variant="outlined" href="#all">
          See all {{ componentCount }}
        </GTButton>
      </template>
    </GTHero>

    <section class="section" aria-labelledby="try-heading">
      <h2 id="try-heading">Try them</h2>
      <p class="section__lead">
        These are the published components, not pictures of them. Use the mouse
        or only the keyboard.
      </p>
      <div class="themebar"><ThemePicker /></div>
      <div class="demos">
        <DemoBlock
          title="Forms"
          :docs="[
            ['select', 'Select'],
            ['date-picker', 'Date Picker'],
            ['radio-group', 'Radio Group'],
            ['checkbox-group', 'Checkbox Group'],
            ['slider', 'Slider'],
            ['toggle', 'Toggle'],
          ]"
        >
          <DemoBookingForm />
        </DemoBlock>
        <DemoBlock
          title="Tables"
          :docs="[
            ['table', 'Table'],
            ['badge', 'Badge'],
          ]"
        >
          <DemoBandTable />
        </DemoBlock>
        <DemoBlock
          title="Navigation"
          :docs="[
            ['stepper', 'Stepper'],
            ['tabs', 'Tabs'],
            ['pagination', 'Pagination'],
          ]"
        >
          <DemoNavigation />
        </DemoBlock>
        <div class="demos demos--pair">
          <DemoBlock title="Trees" :docs="[['tree-view', 'Tree View']]">
            <DemoFiles />
          </DemoBlock>
          <DemoBlock
            title="Dialogs and messages"
            :docs="[
              ['modal', 'Modal'],
              ['drawer', 'Drawer'],
              ['confirm-dialog', 'Confirm Dialog'],
              ['command-palette', 'Command Palette'],
              ['toast', 'Toast'],
            ]"
          >
            <DemoDialogs />
          </DemoBlock>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="start-heading">
      <h2 id="start-heading">Set it up</h2>
      <p class="section__lead">
        Install the packages, import two stylesheets, and use a component. Named
        icons come from
        <a :href="docsPage('icons/vue')">a package of their own</a>.
      </p>
      <div class="codes">
        <GTCodeBlock label="1. Install" :code="install" />
        <GTCodeBlock label="2. Styles and fonts" :code="setup" />
        <GTCodeBlock label="3. A component" :code="use" />
      </div>
    </section>

    <section id="all" class="section" aria-labelledby="all-heading">
      <h2 id="all-heading">All {{ componentCount }} components</h2>
      <p class="section__lead">
        Every one has a page with a live example and what you can set on it.
      </p>
      <div class="index">
        <div v-for="group in componentGroups" :key="group.label">
          <h3>{{ group.label }}</h3>
          <ul>
            <li v-for="[slug, name] in group.items" :key="slug">
              <a :href="docsPage(`vue/${slug}`)">{{ name }}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <PageLinks
      :links="[
        {
          href: '/nuxt',
          title: 'grundtone for Nuxt',
          text: 'One module, no imports.',
        },
        {
          href: '/themes',
          title: 'Themes',
          text: 'Build your own and see which tokens it changes.',
        },
        {
          href: docsPage('vue/composables'),
          title: 'Composables',
          text: 'Form validation, toasts and downloads.',
        },
      ]"
    />
    <GTToastContainer position="bottom-center" />
  </div>
</template>
