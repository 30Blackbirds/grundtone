<script setup lang="ts">
  // A chosen item in GTItemPicker, alone or in its list. Not exported.
  import { computed, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { GTButton } from '../../atoms/Button';
  import type { ItemPickerItem } from './types';

  const props = defineProps<{
    item: ItemPickerItem;
    disabled: boolean;
    readonly: boolean;
    changeText: string;
    changeLabel: string;
    removeLabel: string;
  }>();

  const emit = defineEmits<{ change: []; remove: [] }>();

  const base = computed(() => `${getClassPrefix()}-item-picker`);
  const noteId = useId();
  const note = computed(() => props.item.errorText || props.item.helpText);
</script>

<template>
  <div :class="[`${base}__row`, { [`${base}__row--error`]: !!item.errorText }]">
    <div :class="`${base}__chosen`">
      <div :class="`${base}__text`">
        <slot>
          <span :class="`${base}__label`">{{ item.label }}</span>
          <span v-if="item.description" :class="`${base}__description`">
            {{ item.description }}
          </span>
        </slot>
      </div>
      <div v-if="!readonly" :class="`${base}__buttons`" data-part="actions">
        <slot name="actions">
          <GTButton
            type="button"
            variant="link"
            size="sm"
            data-part="change"
            :disabled="disabled"
            :aria-label="changeLabel"
            :aria-describedby="note ? noteId : undefined"
            @click="emit('change')"
          >
            {{ changeText }}
          </GTButton>
          <button
            type="button"
            data-part="remove"
            :class="`${base}__remove`"
            :disabled="disabled"
            :aria-label="removeLabel"
            @click="emit('remove')"
          >
            <slot name="remove">&times;</slot>
          </button>
        </slot>
      </div>
    </div>
    <p
      v-if="note"
      :id="noteId"
      :class="[`${base}__note`, { [`${base}__note--error`]: item.errorText }]"
    >
      {{ note }}
    </p>
  </div>
</template>
