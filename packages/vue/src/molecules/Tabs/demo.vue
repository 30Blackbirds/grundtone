<script setup lang="ts">
  import { ref } from 'vue';
  import { slugify } from '@grundtone/utils';
  import GTTabs from './Tabs.vue';
  import GTTabPanel from './TabPanel.vue';
  import GTStatusLamp from '../../atoms/StatusLamp/StatusLamp.vue';
  import type { StatusLampState } from '../../atoms/StatusLamp/types';
  import { GTConfirmDialog } from '../ConfirmDialog';
  import { GTButton } from '../../atoms/Button';
  import { GTToggle } from '../../atoms/Toggle';
  import { bands } from '../../../../../fixtures/rockfaker';

  const activeUnderline = ref('overview');
  const activeSegment = ref('vue');
  const activePill = ref('all');
  const activeSmall = ref(`s-${bands[0]!.name}`);

  // The dialog answers the question the tabs asked.
  const unsaved = ref(true);
  const asking = ref(false);
  let answer: (leave: boolean) => void = () => {};
  function askFirst() {
    if (!unsaved.value) return true;
    asking.value = true;
    return new Promise<boolean>(resolve => (answer = resolve));
  }

  const added = ref(bands.slice(0, 2));
  function addBand() {
    added.value = bands.slice(0, added.value.length + 1);
  }

  const icons = ['home', 'calendar', 'users'];
  const lamps: { state: StatusLampState; text: string }[] = [
    { state: 'ok', text: 'online' },
    { state: 'busy', text: 'on stage' },
    { state: 'idle', text: 'offline' },
  ];
  const verticalDemos = (['underline', 'segment', 'pill'] as const).map(
    variant => ({
      variant,
      tabs: bands.slice(0, 3).map((band, i) => ({
        id: `vertical-${variant}-${i}`,
        label: band.name,
        icon: icons[i],
        band,
        lamp: lamps[i],
      })),
    }),
  );

  const tools = [
    { id: 'tool-edit', label: 'Edit', icon: 'pencil' },
    { id: 'tool-history', label: 'History', icon: 'history' },
    { id: 'tool-files', label: 'Files', icon: 'files' },
  ];
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Underline (default)</h3>
      <GTTabs
        v-model="activeUnderline"
        :tabs="[
          { id: 'overview', label: 'Oversigt' },
          { id: 'details', label: 'Detaljer' },
          { id: 'history', label: 'Historik' },
        ]"
      >
        <GTTabPanel id="overview">
          <p>Oversigt over systemets status og nøgletal.</p>
        </GTTabPanel>
        <GTTabPanel id="details">
          <p>Detaljeret visning af konfiguration og indstillinger.</p>
        </GTTabPanel>
        <GTTabPanel id="history">
          <p>Historik over ændringer og handlinger.</p>
        </GTTabPanel>
      </GTTabs>
    </section>

    <section class="gt-demo__section">
      <h3>Segment</h3>
      <GTTabs
        v-model="activeSegment"
        variant="segment"
        :tabs="[
          { id: 'vue', label: 'Vue' },
          { id: 'nuxt', label: 'Nuxt' },
          { id: 'rn', label: 'React Native' },
        ]"
      >
        <GTTabPanel id="vue">
          <p>Vue 3 komponentbibliotek med Composition API.</p>
        </GTTabPanel>
        <GTTabPanel id="nuxt">
          <p>Nuxt-modul med auto-import og CSS-injektion.</p>
        </GTTabPanel>
        <GTTabPanel id="rn">
          <p>React Native med tema-provider og native shadows.</p>
        </GTTabPanel>
      </GTTabs>
    </section>

    <section class="gt-demo__section">
      <h3>As wide as their text, with a control beside them</h3>
      <GTTabs
        variant="segment"
        fit
        aria-label="Calendar"
        :tabs="[
          { id: 'fit-all', label: 'All' },
          { id: 'fit-concerts', label: 'Concerts' },
        ]"
      >
        <template #controls>
          <GTButton size="sm" variant="outlined">Filter</GTButton>
        </template>
        <GTTabPanel id="fit-all"><p>Concerts and rehearsals.</p></GTTabPanel>
        <GTTabPanel id="fit-concerts"><p>Concerts only.</p></GTTabPanel>
      </GTTabs>
    </section>

    <section class="gt-demo__section">
      <h3>Pill</h3>
      <GTTabs
        v-model="activePill"
        variant="pill"
        :tabs="[
          { id: 'all', label: 'Alle' },
          { id: 'atoms', label: 'Atoms' },
          { id: 'molecules', label: 'Molecules' },
        ]"
      >
        <GTTabPanel id="all">
          <p>Viser alle komponenter i biblioteket.</p>
        </GTTabPanel>
        <GTTabPanel id="atoms">
          <p>Button, Badge, Input, Toggle, Select, Details, Autocomplete.</p>
        </GTTabPanel>
        <GTTabPanel id="molecules">
          <p>Accordion, Alert, AnchorLinks, Breadcrumb, Card, Tabs.</p>
        </GTTabPanel>
      </GTTabs>
    </section>

    <section class="gt-demo__section">
      <h3>Small, and wrapping</h3>
      <div style="max-width: 16rem">
        <GTTabs
          v-model="activeSmall"
          variant="segment"
          size="sm"
          wrap
          :tabs="bands.map(({ name }) => ({ id: `s-${name}`, label: name }))"
          aria-label="Bands"
        >
          <GTTabPanel
            v-for="band in bands"
            :id="`s-${band.name}`"
            :key="band.name"
          >
            <p>{{ band.name }} play {{ band.genre }}.</p>
          </GTTabPanel>
        </GTTabs>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>With icons</h3>
      <GTTabs
        :tabs="[
          { id: 'search', label: 'Søg', icon: 'search' },
          { id: 'check', label: 'Godkendt', icon: 'check' },
          { id: 'close', label: 'Lukket', icon: 'close' },
        ]"
      >
        <GTTabPanel id="search">
          <p>Søgeresultater vises her.</p>
        </GTTabPanel>
        <GTTabPanel id="check">
          <p>Godkendte elementer.</p>
        </GTTabPanel>
        <GTTabPanel id="close">
          <p>Lukkede sager.</p>
        </GTTabPanel>
      </GTTabs>
    </section>

    <section class="gt-demo__section">
      <h3>Ask before leaving</h3>
      <GTToggle v-model="unsaved" label="There are unsaved changes" />
      <GTTabs
        :tabs="[
          { id: 'profile', label: 'Profile' },
          { id: 'members', label: 'Members' },
        ]"
        :before-change="askFirst"
      >
        <GTTabPanel id="profile"><p>The profile of the band.</p></GTTabPanel>
        <GTTabPanel id="members"><p>The members of the band.</p></GTTabPanel>
      </GTTabs>
      <GTConfirmDialog
        v-model:open="asking"
        title="Leave without saving?"
        message="Your changes are lost."
        confirm-label="Leave"
        cancel-label="Stay"
        @confirm="
          answer(true);
          asking = false;
        "
        @cancel="answer(false)"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Vertical, with a button after the list</h3>
      <GTTabs
        orientation="vertical"
        :tabs="added.map(({ name }) => ({ id: slugify(name), label: name }))"
        aria-label="Bands"
      >
        <template #after-list>
          <GTButton
            variant="link"
            size="sm"
            :disabled="added.length === bands.length"
            @click="addBand"
            >Add a band</GTButton
          >
        </template>
        <GTTabPanel
          v-for="band in added"
          :id="slugify(band.name)"
          :key="band.name"
        >
          <p>{{ band.name }} play {{ band.genre }}.</p>
        </GTTabPanel>
      </GTTabs>
    </section>

    <section class="gt-demo__section">
      <h3>Icons alone, after the panel</h3>
      <GTTabs
        icon-only
        orientation="vertical"
        list-position="end"
        :tabs="tools"
        aria-label="Tools"
      >
        <GTTabPanel v-for="tool in tools" :id="tool.id" :key="tool.id">
          <p>{{ tool.label }}</p>
        </GTTabPanel>
      </GTTabs>
    </section>

    <section
      v-for="{ variant, tabs } in verticalDemos"
      :key="variant"
      class="gt-demo__section"
    >
      <h3>Vertical, {{ variant }}</h3>
      <GTTabs
        orientation="vertical"
        :variant="variant"
        :tabs="tabs"
        aria-label="Bands"
      >
        <template #trailing="{ tab }">
          <GTStatusLamp
            :state="tabs.find(t => t.id === tab.id)?.lamp.state"
            :state-label="tabs.find(t => t.id === tab.id)?.lamp.text"
            size="sm"
          />
        </template>
        <GTTabPanel v-for="tab in tabs" :id="tab.id" :key="tab.id">
          <p>
            {{ tab.band.name }} play {{ tab.band.genre }} and formed in
            {{ tab.band.formedYear }} in {{ tab.band.city }}.
          </p>
        </GTTabPanel>
      </GTTabs>
    </section>
  </div>
</template>
