<script setup lang="ts">
  import { ref } from 'vue';
  import GTModal from './Modal.vue';
  import { GTButton } from '../../atoms/Button';
  import { GTKbd } from '../../atoms/Kbd';
  import type { ModalSize } from './types';

  const showStandard = ref(false);
  const showPersistent = ref(false);
  const showSlideUp = ref(false);
  const showFade = ref(false);
  const showSlideDown = ref(false);
  const showWindow = ref(false);
  const showNested = ref(false);
  const showOptions = ref(false);
  const showBox = ref(false);
  const sizeOpen = ref<ModalSize | null>(null);
  const sizes: ModalSize[] = ['sm', 'md', 'lg', 'full'];
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Standard (scale)</h3>
      <GTButton variant="primary" size="sm" @click="showStandard = true">
        Åbn modal
      </GTButton>
      <GTModal v-model:open="showStandard" title="Standard modal">
        <p>
          Denne modal kan lukkes med Escape, klik på baggrund, eller
          luk-knappen.
        </p>
        <template #footer>
          <GTButton variant="outlined" size="sm" @click="showStandard = false"
            >Annuller</GTButton
          >
          <GTButton variant="primary" size="sm" @click="showStandard = false"
            >Bekræft</GTButton
          >
        </template>
      </GTModal>
    </section>

    <section class="gt-demo__section">
      <h3>Persistent (kræver handling)</h3>
      <GTButton variant="negative" size="sm" @click="showPersistent = true">
        Slet konto
      </GTButton>
      <GTModal v-model:open="showPersistent" title="Slet konto?" persistent>
        <p>
          Er du sikker på at du vil slette din konto? Denne handling kan ikke
          fortrydes.
        </p>
        <template #footer>
          <GTButton variant="outlined" size="sm" @click="showPersistent = false"
            >Annuller</GTButton
          >
          <GTButton variant="negative" size="sm" @click="showPersistent = false"
            >Slet konto</GTButton
          >
        </template>
      </GTModal>
    </section>

    <section class="gt-demo__section">
      <h3>Window variant (title bar slot, nested modal)</h3>
      <GTButton size="sm" @click="showWindow = true">Åbn vindue</GTButton>
      <GTModal v-model:open="showWindow" title="Indstillinger" variant="window">
        <template #titlebar>
          <GTKbd keys="esc" size="sm" />
        </template>
        <p>
          Samme ramme og titellinje som et kort med variant="window". Escape
          lukker det øverste lag først.
        </p>
        <GTButton size="sm" @click="showNested = true">Åbn en til</GTButton>
        <GTModal
          v-model:open="showNested"
          title="Bekræft"
          variant="window"
          size="sm"
        >
          <p>Escape lukker kun denne.</p>
        </GTModal>
      </GTModal>
    </section>

    <section class="gt-demo__section">
      <h3>Window options (close first, centred title, rise)</h3>
      <GTButton size="sm" @click="showOptions = true">Open window</GTButton>
      <GTModal
        v-model:open="showOptions"
        title="Settings"
        variant="window"
        close-position="start"
        title-align="center"
        transition="rise"
      >
        <template #titlebar>
          <GTKbd keys="esc" size="sm" />
        </template>
        <p>The title is centred in the whole bar.</p>
      </GTModal>
      <GTButton size="sm" @click="showBox = true">Open with a box</GTButton>
      <GTModal
        v-model:open="showBox"
        title="Settings"
        variant="window"
        close-position="start"
        close-icon="box"
        title-align="center"
      >
        <p>The close button is an empty square box.</p>
      </GTModal>
    </section>

    <section class="gt-demo__section">
      <h3>Sizes</h3>
      <div class="gt-demo__stack--row">
        <GTButton v-for="s in sizes" :key="s" size="sm" @click="sizeOpen = s">{{
          s
        }}</GTButton>
      </div>
      <GTModal
        :open="sizeOpen !== null"
        :title="`Størrelse ${sizeOpen}`"
        :size="sizeOpen ?? 'md'"
        @update:open="sizeOpen = null"
      >
        <p>Bredden følger size-prop'en.</p>
      </GTModal>
    </section>

    <section class="gt-demo__section">
      <h3>Transitions</h3>
      <div class="gt-demo__stack--row">
        <GTButton size="sm" @click="showFade = true">Fade</GTButton>
        <GTButton size="sm" @click="showSlideUp = true">Slide up</GTButton>
        <GTButton size="sm" @click="showSlideDown = true">Slide down</GTButton>
      </div>
      <GTModal v-model:open="showFade" title="Fade" transition="fade">
        <p>Fade transition.</p>
        <template #footer>
          <GTButton variant="primary" size="sm" @click="showFade = false"
            >OK</GTButton
          >
        </template>
      </GTModal>
      <GTModal
        v-model:open="showSlideUp"
        title="Slide Up"
        transition="slide-up"
      >
        <p>Slide up transition — bottom sheet feel.</p>
        <template #footer>
          <GTButton variant="primary" size="sm" @click="showSlideUp = false"
            >OK</GTButton
          >
        </template>
      </GTModal>
      <GTModal
        v-model:open="showSlideDown"
        title="Slide Down"
        transition="slide-down"
      >
        <p>Slide down transition.</p>
        <template #footer>
          <GTButton variant="primary" size="sm" @click="showSlideDown = false"
            >OK</GTButton
          >
        </template>
      </GTModal>
    </section>
  </div>
</template>

<style lang="scss">
  .gt-demo {
    &__stack--row {
      display: flex;
      gap: tokens.space('sm');
    }
  }
</style>
