<script setup lang="ts">
  import { computed } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import GTModal from '../Modal/Modal.vue';
  import { GTButton } from '../../atoms/Button';
  import type { ConfirmDialogProps } from './types';

  withDefaults(defineProps<ConfirmDialogProps>(), {
    message: undefined,
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    destructive: false,
    confirmDisabled: false,
    loading: false,
    // Left unset so GTModal applies its own defaults.
    closeLabel: undefined,
    variant: undefined,
    transition: undefined,
    closePosition: undefined,
    closeIcon: undefined,
    titleAlign: undefined,
    initialFocus: undefined,
  });

  const emit = defineEmits<{
    'update:open': [value: boolean];
    confirm: [];
    cancel: [];
  }>();

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-confirm-dialog`);

  function close() {
    emit('update:open', false);
  }

  function onCancel() {
    emit('cancel');
    close();
  }

  // Confirm does NOT auto-close — the parent decides when to close (e.g. after
  // an async action resolves). Bind `:loading` while it runs.
  function onConfirm() {
    emit('confirm');
  }
</script>

<template>
  <GTModal
    :open="open"
    :title="title"
    :close-label="closeLabel"
    :variant="variant"
    :transition="transition"
    :close-position="closePosition"
    :close-icon="closeIcon"
    :title-align="titleAlign"
    :initial-focus="initialFocus"
    @update:open="(v: boolean) => emit('update:open', v)"
    @close="onCancel"
  >
    <p v-if="message" :class="`${base}__message`">{{ message }}</p>
    <slot />
    <template #footer>
      <GTButton
        variant="secondary"
        size="sm"
        :disabled="loading"
        @click="onCancel"
      >
        {{ cancelLabel }}
      </GTButton>
      <GTButton
        :variant="destructive ? 'negative' : 'primary'"
        size="sm"
        :disabled="confirmDisabled"
        :loading="loading"
        @click="onConfirm"
      >
        {{ confirmLabel }}
      </GTButton>
    </template>
  </GTModal>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-confirm-dialog {
    &__message {
      margin: 0;
      color: tokens.color('text-secondary');
    }
  }
</style>
