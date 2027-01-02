<script setup lang="ts">
  import { ref } from 'vue';
  import { venues } from '../../../../../fixtures/rockfaker';
  import GTButton from '../../atoms/Button/Button.vue';
  import GTCheckbox from '../../atoms/Checkbox/Checkbox.vue';
  import GTIcon from '../../atoms/Icon/Icon.vue';
  import GTInput from '../../atoms/Input/Input.vue';
  import GTPopover from './Popover.vue';

  const name = ref(venues[0]!.name);
  const draft = ref('');
  const seated = ref(true);
  const standing = ref(false);
  const row =
    'display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center';
  const column = 'display: flex; flex-direction: column; gap: 0.75rem';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>A small form</h3>
      <div :style="row">
        <strong>{{ name }}</strong>
        <GTPopover
          label="Rename"
          size="sm"
          @update:open="draft = $event ? name : draft"
        >
          <template #default="{ close }">
            <form
              :style="column"
              @submit.prevent="
                name = draft;
                close();
              "
            >
              <GTInput v-model="draft" label="Name of the venue" />
              <GTButton type="submit" size="sm">Save</GTButton>
            </form>
          </template>
        </GTPopover>
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>An icon as the trigger, and lined up to the right</h3>
      <GTPopover aria-label="Filter venues" align="right">
        <template #trigger><GTIcon name="settings" size="sm" /></template>
        <div :style="column">
          <GTCheckbox v-model="seated" label="Seated" />
          <GTCheckbox v-model="standing" label="Standing" />
        </div>
      </GTPopover>
    </section>

    <section class="gt-demo__section">
      <h3>Above, and with text alone</h3>
      <GTPopover label="What is this?" variant="secondary" position="top">
        {{ venues[1]!.name }} in {{ venues[1]!.city }} has room for
        {{ venues[1]!.capacity }} people.
      </GTPopover>
    </section>
  </div>
</template>
