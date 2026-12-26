<script setup lang="ts">
  const modal = ref(false);
  const drawer = ref(false);
  const confirm = ref(false);
  const palette = ref(false);
  useCommandPaletteShortcut(palette);
  const toast = useToast();

  function cancelled() {
    confirm.value = false;
    toast.success('The booking is cancelled');
  }
</script>

<template>
  <div class="demo__row">
    <GTButton variant="outlined" @click="modal = true">Modal</GTButton>
    <GTButton variant="outlined" @click="drawer = true">Drawer</GTButton>
    <GTButton variant="outlined" @click="confirm = true">Confirm</GTButton>
    <GTButton variant="outlined" @click="palette = true">
      Command palette
    </GTButton>
    <GTButton variant="outlined" @click="toast.info('Sound check at 16:00')">
      Toast
    </GTButton>

    <GTModal v-model:open="modal" title="Sound check">
      Focus stays in here until you close it, and goes back to the button
      afterwards. Escape closes it.
      <template #footer>
        <GTButton size="sm" @click="modal = false">Got it</GTButton>
      </template>
    </GTModal>
    <GTDrawer v-model:open="drawer" side="right" aria-label="Booking details">
      <div class="demo__drawer">
        <h2>Booking details</h2>
        <p>A panel for what does not need a page of its own.</p>
        <GTButton size="sm" @click="drawer = false">Close</GTButton>
      </div>
    </GTDrawer>
    <GTConfirmDialog
      v-model:open="confirm"
      title="Cancel the booking?"
      message="The venue is told at once."
      confirm-label="Cancel booking"
      cancel-label="Keep it"
      destructive
      @confirm="cancelled"
    />
    <GTCommandPalette
      v-model:open="palette"
      :groups="[
        {
          label: 'Actions',
          items: [
            { id: 'book', title: 'Book a venue' },
            { id: 'invite', title: 'Invite the band' },
          ],
        },
      ]"
      @select="toast(`You chose: ${$event.title}`)"
    />
  </div>
</template>
