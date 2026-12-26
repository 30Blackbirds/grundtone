<script setup lang="ts">
  import { applyThemeToDOM } from '@grundtone/vue';
  import { venues } from '../../../fixtures/rockfaker';
  import { docsPage } from '../lib/components';
  import { pageSeo, THEMES_DESCRIPTION, THEMES_TITLE } from '../lib/seo';
  import { contrast, customThemeCode, themes } from '../lib/themes';

  useHead({
    title: THEMES_TITLE,
    ...pageSeo({
      path: '/themes',
      title: THEMES_TITLE,
      description: THEMES_DESCRIPTION,
    }),
  });

  const { active, custom, entry, customise } = useSiteTheme();
  const colorId = useId();
  const ratio = computed(() => contrast(custom.value.primary, '#ffffff'));
  const code = computed(() => customThemeCode(custom.value));

  // ── Two themes on one page ────────────────────────────────────────────────
  const brands = [themes.resotone, themes.dark];
  const panels = useTemplateRef<HTMLElement[]>('panels');
  onMounted(() =>
    panels.value?.forEach((panel, index) =>
      applyThemeToDOM(brands[index].theme, panel),
    ),
  );
  const scoped = `applyThemeToDOM(customerA, document.querySelector('#a'));
applyThemeToDOM(customerB, document.querySelector('#b'));`;
</script>

<template>
  <div>
    <GTHero align="left">
      <template #eyebrow>
        <GTBadge variant="neutral">Design tokens</GTBadge>
        <GTBadge variant="neutral">CSS variables</GTBadge>
        <GTBadge variant="neutral">a part of 30blackbirds</GTBadge>
      </template>
      <template #title>Change the theme while the app runs</template>
      <template #subtitle>
        A theme is a list of values. Every component reads them as CSS
        variables, so new values show at once, without a build or a deploy. Pick
        one and this whole site changes.
      </template>
    </GTHero>

    <section class="section" aria-labelledby="pick-heading">
      <h2 id="pick-heading">Pick a theme, or build one</h2>
      <div class="themebar"><ThemePicker /></div>
      <div class="builder">
        <div class="builder__form">
          <div class="builder__color">
            <label :for="colorId">Your colour</label>
            <input
              :id="colorId"
              type="color"
              :value="custom.primary"
              @input="
                customise({
                  primary: ($event.target as HTMLInputElement).value,
                })
              "
            />
            <code>{{ custom.primary }}</code>
          </div>
          <GTSlider
            :model-value="custom.radius"
            :min="0"
            :max="24"
            label="Round corners, in pixels"
            show-value
            @update:model-value="customise({ radius: $event as number })"
          />
          <p class="builder__note">
            Contrast with white: {{ ratio.toFixed(1) }} to 1.
            {{
              ratio >= 4.5
                ? 'Text in this colour is easy to read.'
                : 'Text needs at least 4.5, so choose a darker colour.'
            }}
          </p>
          <GTButton
            v-if="active !== 'custom'"
            variant="outlined"
            size="sm"
            @click="customise({})"
          >
            Use my theme
          </GTButton>
        </div>
        <GTCard :title="venues[0].name" class="builder__preview">
          <GTStack>
            <GTAlert variant="info" heading="Doors open at 19:00">
              {{ venues[0].city }}, room for {{ venues[0].capacity }}.
            </GTAlert>
            <GTInput model-value="2" label="Tickets" type="number" />
            <GTCluster>
              <GTButton>Buy tickets</GTButton>
              <GTButton variant="outlined">Not now</GTButton>
            </GTCluster>
          </GTStack>
        </GTCard>
      </div>
      <GTCodeBlock label="The same theme in your app" :code="code" />
    </section>

    <div class="section"><TokenChanges :entry="entry" /></div>

    <section class="section" aria-labelledby="scoped-heading">
      <h2 id="scoped-heading">More than one theme on a page</h2>
      <p class="section__lead">
        A theme can be put on any element instead of the whole page: one for
        each customer, or a preview next to the real thing. These two stay as
        they are when you change the theme above.
      </p>
      <div class="brands">
        <div
          v-for="(brand, index) in brands"
          :key="brand.label"
          ref="panels"
          class="brands__panel"
        >
          <h3>{{ brand.label }}</h3>
          <GTInput :model-value="venues[index + 1].name" :label="'Venue'" />
          <GTCluster>
            <GTButton>Book</GTButton>
            <GTBadge variant="success" dot>Free</GTBadge>
          </GTCluster>
        </div>
      </div>
      <GTCodeBlock label="A theme on one element" :code="scoped" />
    </section>

    <PageLinks
      :links="[
        {
          href: docsPage('guide/theme-configuration'),
          title: 'Theme configuration',
          text: 'Every value a theme can have.',
        },
        {
          href: '/vue',
          title: 'grundtone for Vue',
          text: 'Try the components in the theme you chose.',
        },
        {
          href: '/nuxt',
          title: 'grundtone for Nuxt',
          text: 'Set the theme in nuxt.config, with light and dark.',
        },
      ]"
    />
  </div>
</template>
