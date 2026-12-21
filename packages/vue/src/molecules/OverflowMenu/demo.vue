<script setup lang="ts">
  import { ref } from 'vue';
  import GTOverflowMenu from './OverflowMenu.vue';
  import { GTAvatar } from '../../atoms/Avatar';
  import { GTKbd } from '../../atoms/Kbd';
  import {
    people,
    places as fixturePlaces,
    venues,
  } from '../../../../../fixtures/rockfaker';

  const [studio, association] = fixturePlaces;
  const person = people[0];

  const lastAction = ref('');
  const currentSort = ref('newest');

  const sortItems = [
    { label: 'Nyeste først', value: 'newest' },
    { label: 'Ældste først', value: 'oldest' },
    { label: 'Navn (A-Å)', value: 'name-asc' },
    { label: 'Navn (Å-A)', value: 'name-desc' },
  ];

  const currentPlace = ref('studio');
  const places = [
    {
      label: studio.name,
      value: 'studio',
      description: 'Studio 1 · Tenant',
      avatar: { name: studio.name, shape: 'square' as const },
    },
    {
      label: venues[0].name,
      value: 'venue',
      description: 'Owner',
      avatar: { name: venues[0].name, shape: 'square' as const },
      dot: true,
    },
    {
      label: association.name,
      value: 'association',
      description: 'Rehearsal room · Member',
      avatar: { name: association.name, shape: 'square' as const },
    },
  ];

  const accountGroups = [
    {
      label: 'Konto',
      items: [
        { label: 'Profil', value: 'profile', icon: 'users' },
        {
          label: 'Indstillinger',
          value: 'settings',
          icon: 'settings',
          hint: '⌘,',
        },
        { label: 'Fakturering', value: 'billing', icon: 'credit-card' },
      ],
    },
    {
      label: 'Arbejde',
      items: [
        {
          label: 'Kalender',
          value: 'calendar',
          icon: 'calendar',
          hint: '3',
          hintLabel: '3 nye',
        },
        { label: 'Filer', value: 'files', icon: 'folder' },
      ],
    },
    {
      items: [
        {
          label: 'Hjælp',
          href: 'https://example.com/help',
          target: '_blank',
          icon: 'external-link',
        },
        { label: 'Skriv til support', href: 'mailto:support@example.com' },
        { label: 'Log ud', value: 'logout', danger: true },
      ],
    },
  ];
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Standard (actions)</h3>
      <div class="flex items-center gap-2">
        <GTOverflowMenu
          :items="[
            { label: 'Redigér', value: 'edit' },
            { label: 'Dupliker', value: 'duplicate' },
            { label: 'Arkivér', value: 'archive' },
            { label: 'Slet', value: 'delete', danger: true },
          ]"
          @select="lastAction = $event.label"
        />
        <p v-if="lastAction" class="body-text-sm text-secondary">
          Sidst valgt: {{ lastAction }}
        </p>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>With label</h3>
      <GTOverflowMenu
        label="Handlinger"
        :items="[
          { label: 'Eksportér CSV', value: 'csv' },
          { label: 'Eksportér PDF', value: 'pdf' },
          { label: 'Print', value: 'print' },
        ]"
        @select="lastAction = $event.label"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Sorting</h3>
      <GTOverflowMenu
        label="Sortér"
        align="left"
        :items="
          sortItems.map(item => ({
            ...item,
            active: item.value === currentSort,
          }))
        "
        @select="currentSort = $event.value ?? currentSort"
      />
      <p class="body-text-sm text-secondary mt-2">
        Aktiv sortering: {{ currentSort }}
      </p>
    </section>

    <section class="gt-demo__section">
      <h3>Switcher (avatar, sub-line, current, unread dot)</h3>
      <GTOverflowMenu
        :label="places.find(p => p.value === currentPlace)?.label"
        trigger-dot
        align="left"
        :items="
          places.map(place => ({
            ...place,
            current: place.value === currentPlace,
          }))
        "
        @select="currentPlace = $event.value ?? currentPlace"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Account menu (trigger slot, groups, icons, hints, links, footer)</h3>
      <GTOverflowMenu
        align="left"
        :groups="accountGroups"
        @select="lastAction = $event.label"
      >
        <template #trigger>
          <GTAvatar :name="person.fullName" size="xs" decorative />
          <span>{{ person.fullName }}</span>
        </template>
        <template #footer>
          {{ person.email }} · version 1.4.2 ·
          <GTKbd keys="mod+k" size="sm" /> åbner søgning
        </template>
      </GTOverflowMenu>
    </section>

    <section class="gt-demo__section">
      <h3>Left aligned</h3>
      <GTOverflowMenu
        align="left"
        :items="[
          { label: 'Profil', value: 'profile' },
          { label: 'Indstillinger', value: 'settings' },
          { label: 'Log ud', value: 'logout', danger: true },
        ]"
      />
    </section>
  </div>
</template>
