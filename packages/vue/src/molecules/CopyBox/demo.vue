<script setup lang="ts">
  import { ref } from 'vue';
  import { GTButton } from '../../atoms/Button';
  import { GTModal } from '../Modal';
  import GTCopyBox from './CopyBox.vue';

  const open = ref(false);
  const key = 'example-key-7Q2mVx9LrT4bNc8WzK1pYd6HsJ3fGa5EuR0oXiBvMtC2nQwPlZk';
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>With a hint</h3>
      <GTCopyBox
        heading="Copy your new key now. It is shown only once."
        :value="key"
        hint="Keep it on your server, where you keep other secrets."
      />
    </section>

    <section class="gt-demo__section">
      <h3>Only the value</h3>
      <GTCopyBox value="https://example.com/setlist" variant="outlined" />
    </section>

    <section class="gt-demo__section">
      <h3>In a modal, with focus on the button</h3>
      <GTButton size="sm" @click="open = true">Invite</GTButton>
      <GTModal
        v-model:open="open"
        title="Invitation ready"
        initial-focus=".gt-copy-box__button"
      >
        <GTCopyBox
          heading="Send this link"
          value="https://example.com/invitations/3f9c1e7a5b2d48c6"
          hint="It works for seven days."
        />
      </GTModal>
    </section>
  </div>
</template>
