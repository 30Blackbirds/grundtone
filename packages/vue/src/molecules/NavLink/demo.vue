<script setup lang="ts">
  import { ref } from 'vue';
  import GTNavLink from './NavLink.vue';
  import GTNavList from './NavList.vue';

  const settingsOpen = ref(false);

  const studios = [
    { label: 'Studio 1', href: '#studio-1', current: true },
    { label: 'Studio 2', href: '#studio-2' },
  ];

  const settings = [
    { label: 'General', href: '#general' },
    { label: 'People', href: '#people', current: true },
    { label: 'Billing', href: '#billing' },
  ];
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Side navigation</h3>
      <nav aria-label="Main" style="max-width: 16rem">
        <GTNavList>
          <GTNavLink label="Overview" href="#overview" icon="home" />
          <GTNavLink label="Calendar" href="#calendar" icon="calendar" dot />
          <GTNavLink label="People" href="#people" icon="users" />
          <GTNavLink
            label="Settings"
            href="#settings"
            icon="settings"
            :children="settings"
          />
        </GTNavList>
      </nav>
    </section>

    <section class="gt-demo__section">
      <h3>A group that is always open</h3>
      <nav aria-label="Studios" style="max-width: 16rem">
        <GTNavList>
          <GTNavLink label="Overview" href="#overview" icon="home" />
          <GTNavLink
            label="Studios"
            icon="key"
            :collapsible="false"
            :children="studios"
          />
          <GTNavLink label="Calendar" href="#calendar" icon="calendar" />
        </GTNavList>
      </nav>
    </section>

    <section class="gt-demo__section">
      <h3>Current page and controlled expansion</h3>
      <nav aria-label="Secondary" style="max-width: 16rem">
        <GTNavList>
          <GTNavLink label="Bookings" href="#bookings" current />
          <GTNavLink
            v-model:expanded="settingsOpen"
            label="Reports"
            href="#reports"
          >
            <template #children>
              <GTNavLink label="Monthly" href="#monthly" />
              <GTNavLink label="Yearly" href="#yearly" />
            </template>
          </GTNavLink>
        </GTNavList>
      </nav>
      <p>Reports expanded: {{ settingsOpen }}</p>
    </section>
  </div>
</template>
