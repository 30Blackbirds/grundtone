<script setup lang="ts">
  import { ref } from 'vue';
  import GTConfirmDialog from './ConfirmDialog.vue';
  import { GTButton } from '../../atoms/Button';
  import { GTInput } from '../../atoms/Input';

  const confirmOpen = ref(false);
  const deleteOpen = ref(false);
  const deleting = ref(false);
  const typeOpen = ref(false);
  const typed = ref('');
  const projectName = 'north-stage';

  function askForName() {
    typed.value = '';
    typeOpen.value = true;
  }

  function runDelete() {
    deleting.value = true;
    setTimeout(() => {
      deleting.value = false;
      deleteOpen.value = false;
    }, 1200);
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Standard</h3>
      <GTButton variant="primary" size="sm" @click="confirmOpen = true"
        >Publish</GTButton
      >
      <GTConfirmDialog
        v-model:open="confirmOpen"
        title="Publish changes?"
        message="Your tokens go live at once."
        confirm-label="Publish"
        @confirm="confirmOpen = false"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Destructive, with async loading</h3>
      <GTButton variant="negative" size="sm" @click="deleteOpen = true"
        >Delete key</GTButton
      >
      <GTConfirmDialog
        v-model:open="deleteOpen"
        title="Delete API key?"
        message="The key stops working. This cannot be undone."
        confirm-label="Delete"
        destructive
        :loading="deleting"
        @confirm="runDelete"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Type the name to confirm</h3>
      <GTButton variant="negative" size="sm" @click="askForName"
        >Delete project</GTButton
      >
      <GTConfirmDialog
        v-model:open="typeOpen"
        title="Delete project?"
        message="The project and all its versions are deleted. This cannot be undone."
        confirm-label="Delete"
        destructive
        :confirm-disabled="typed !== projectName"
        initial-focus="input"
        @confirm="typeOpen = false"
      >
        <GTInput v-model="typed" :label="`Type ${projectName} to confirm`" />
      </GTConfirmDialog>
    </section>
  </div>
</template>
