<script setup lang="ts">
  import { computed, onBeforeUpdate, onUpdated, ref, useId } from 'vue';
  import { getClassPrefix } from '@grundtone/core';
  import { formatAccept, formatBytes, generateId } from '@grundtone/utils';
  import { useControlAttrs } from '../../composables/useControlAttrs';
  import { useFileDrop } from '../../composables/useFileDrop';
  import { GTIcon } from '../Icon';
  import { GTMeter } from '../Meter';
  import type {
    FileUploadProgress,
    FileUploadProps,
    SelectedFile,
  } from './types';
  import { FieldMessage, fieldMessageId } from '../Input/FieldMessage';
  import { RequiredMark } from '../Input/RequiredMark';

  const props = withDefaults(defineProps<FileUploadProps>(), {
    removeFileLabel: (fileName: string) => `Remove ${fileName}`,
    dropText: 'Drag files here or',
    browseText: 'click to browse',
    locale: 'en',
    maxSizeLabel: (size: string) => `Max ${size}`,
    acceptLabel: (accept: string) => formatAccept(accept),
    tooLargeMessage: (fileName: string, size: string) =>
      `${fileName} is too large (max ${size})`,
    label: undefined,
    helpText: undefined,
    errorText: undefined,
    accept: undefined,
    maxSize: undefined,
    multiple: false,
    disabled: false,
    required: false,
    id: undefined,
    uploads: undefined,
    uploadProgressLabel: (fileName: string) => `Uploading ${fileName}`,
    uploadDoneLabel: 'Done',
    retryLabel: 'Retry',
  });

  const emit = defineEmits<{
    change: [files: File[]];
    error: [message: string];
    retry: [id: string | number];
  }>();

  defineOptions({ inheritAttrs: false });
  // The input is emptied after each choice, so a `name` on it would send an
  // empty file with a form.
  const { frameAttrs, controlAttrs, describedBy } = useControlAttrs(
    name => name === 'name',
  );

  defineSlots<{
    /** Replaces the drop zone text (`dropText` and `browseText`) */
    'drop-text'?: () => unknown;
  }>();

  function fileSize(bytes: number): string {
    return formatBytes(bytes, props.locale);
  }

  /** Progress as a whole percent, clamped to 0..100. */
  function percent(u: FileUploadProgress): number {
    const v = Number.isFinite(u.progress) ? u.progress : 0;
    return Math.round(Math.min(1, Math.max(0, v)) * 100);
  }

  function uploadTone(u: FileUploadProgress) {
    if (u.error) return 'error' as const;
    return percent(u) >= 100 ? ('success' as const) : ('primary' as const);
  }

  // A retry button can disappear while it has focus: the retry starts, or it
  // fails for good. Focus then moves to the upload's row, not to <body>.
  const uploadsRef = ref<HTMLElement | null>(null);
  let focusedRow: HTMLElement | null | undefined;
  onBeforeUpdate(() => {
    focusedRow =
      uploadsRef.value?.querySelector<HTMLElement>('li:focus-within');
  });
  onUpdated(() => {
    if (!focusedRow?.matches(':focus-within')) focusedRow?.focus();
  });

  const p = computed(() => getClassPrefix());
  const base = computed(() => `${p.value}-file-upload`);
  const inputBase = computed(() => `${p.value}-input`);
  const autoId = `file-${useId()}`;
  const inputId = computed(() => props.id ?? autoId);
  const descId = computed(() => fieldMessageId(props, inputId.value));

  const files = ref<SelectedFile[]>([]);
  const inputRef = ref<HTMLInputElement | null>(null);

  function addFiles(fileList: FileList | File[] | null) {
    if (!fileList) return;

    const accepted: File[] = [];
    for (const file of Array.from(fileList)) {
      if (props.maxSize && file.size > props.maxSize) {
        emit(
          'error',
          props.tooLargeMessage(file.name, fileSize(props.maxSize)),
        );
        continue;
      }
      accepted.push(file);
    }
    if (accepted.length === 0) return;

    // With `uploads` the app has the list: no second one here, and `change`
    // carries the new files only, so none is uploaded twice.
    if (props.uploads) {
      emit('change', props.multiple ? accepted : accepted.slice(-1));
      return;
    }

    files.value.push(...accepted.map(file => ({ file, id: generateId('f') })));

    if (!props.multiple && files.value.length > 1) {
      files.value = [files.value[files.value.length - 1]];
    }

    emit(
      'change',
      files.value.map(f => f.file),
    );
  }

  function removeFile(id: string) {
    files.value = files.value.filter(f => f.id !== id);
    emit(
      'change',
      files.value.map(f => f.file),
    );
  }

  // Shared with GTDropZone: only file drags count, enter/leave are counted.
  // No accept filter here: a dropped file is listed like a picked one.
  const { dragging: dragover, handlers: dropHandlers } = useFileDrop({
    disabled: () => props.disabled,
    onFiles: files => addFiles(files),
  });

  function onClick() {
    if (!props.disabled) inputRef.value?.click();
  }

  function onInputChange(e: Event) {
    addFiles((e.target as HTMLInputElement).files);
    if (inputRef.value) inputRef.value.value = '';
  }
</script>

<template>
  <div :class="`${inputBase}-field`" v-bind="frameAttrs()">
    <label v-if="label" :for="inputId" :class="`${inputBase}-label`">
      {{ label }}<RequiredMark v-if="required" />
    </label>

    <FieldMessage :id="descId" :help-text="helpText" :error-text="errorText" />

    <div
      :class="[
        `${base}__dropzone`,
        {
          [`${base}__dropzone--dragover`]: dragover,
          [`${base}__dropzone--error`]: !!errorText,
          [`${base}__dropzone--disabled`]: disabled,
        },
      ]"
      @click="onClick"
      v-on="dropHandlers"
    >
      <GTIcon name="upload" size="xl" :class="`${base}__icon`" />
      <p :class="`${base}__text`">
        <slot name="drop-text">
          {{ dropText }} <span>{{ browseText }}</span>
        </slot>
      </p>
      <p v-if="accept || maxSize" :class="`${base}__hint`">
        <template v-if="maxSize">{{
          maxSizeLabel(fileSize(maxSize))
        }}</template>
        <template v-if="accept && maxSize"> · </template>
        <template v-if="accept">{{ acceptLabel(accept) }}</template>
      </p>

      <input
        v-bind="controlAttrs()"
        :id="inputId"
        ref="inputRef"
        :class="`${base}__input`"
        type="file"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        :required="required && !files.length && !uploads?.length"
        :aria-describedby="describedBy(descId)"
        @change="onInputChange"
      />
    </div>

    <ul v-if="!uploads && files.length > 0" :class="`${base}__files`">
      <li v-for="f in files" :key="f.id" :class="`${base}__file`">
        <GTIcon name="file" size="sm" :class="`${base}__file-icon`" />
        <span :class="`${base}__filename`">{{ f.file.name }}</span>
        <span :class="`${base}__filesize`">{{ fileSize(f.file.size) }}</span>
        <button
          type="button"
          :class="`${base}__remove`"
          :aria-label="removeFileLabel(f.file.name)"
          @click="removeFile(f.id)"
        >
          &times;
        </button>
      </li>
    </ul>

    <ul
      v-if="uploads?.length"
      ref="uploadsRef"
      :class="`${base}__uploads`"
      role="list"
    >
      <li
        v-for="u in uploads"
        :key="u.id"
        :class="[`${base}__upload`, { [`${base}__upload--error`]: !!u.error }]"
        tabindex="-1"
      >
        <div :class="`${base}__upload-head`">
          <span :class="`${base}__filename`">{{ u.name }}</span>
          <span
            v-if="!u.error && percent(u) >= 100"
            :class="`${base}__upload-status`"
          >
            {{ uploadDoneLabel }}
          </span>
          <span
            v-else-if="!u.error"
            :class="`${base}__upload-status`"
            aria-hidden="true"
          >
            {{ percent(u) }} %
          </span>
        </div>
        <GTMeter
          :value="percent(u)"
          :tone="uploadTone(u)"
          :label="uploadProgressLabel(u.name)"
        />
        <div v-if="u.error" :class="`${base}__upload-error-row`">
          <p :class="`${base}__upload-error`" role="alert">{{ u.error }}</p>
          <button
            v-if="u.retryable !== false"
            type="button"
            :class="`${base}__retry`"
            @click="emit('retry', u.id)"
          >
            {{ retryLabel }}<span class="sr-only">: {{ u.name }}</span>
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style lang="scss">
  $prefix: 'gt' !default;

  .#{$prefix}-file-upload {
    &__dropzone {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: tokens.space('sm');
      padding: tokens.space('2xl') tokens.space('lg');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('lg');
      background: tokens.color('surface-alt');
      cursor: pointer;
      text-align: center;
      transition:
        border-color tokens.duration('fast') tokens.ease('ease'),
        background-color tokens.duration('fast') tokens.ease('ease'),
        box-shadow tokens.duration('fast') tokens.ease('ease');

      &:hover {
        border-color: tokens.color('primary');
        box-shadow: 0 0 0 3px
          color-mix(in srgb, #{tokens.color('primary')} 10%, transparent);
      }

      &--dragover {
        border-color: tokens.color('primary');
        background: color-mix(
          in srgb,
          #{tokens.color('primary')} 6%,
          #{tokens.color('surface-alt')}
        );
        box-shadow: 0 0 0 3px
          color-mix(in srgb, #{tokens.color('primary')} 15%, transparent);
      }

      &--error {
        border-color: tokens.color('error');
      }

      &--disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
    }

    &__icon {
      color: tokens.color('text-secondary');
      opacity: 0.5;
    }

    &__text {
      font-size: tokens.font-size('sm');
      font-weight: tokens.font-weight('medium');
      color: tokens.color('text');

      // The drop zone sits on surface-alt, where a theme's primary may fall
      // below 4.5:1 although it passes on surface. The link text keeps the
      // text colour; the underline carries the primary colour.
      span {
        text-decoration: underline;
        text-decoration-color: tokens.color('primary');
        text-decoration-thickness: 2px;
        text-underline-offset: 0.2em;
      }
    }

    &__hint {
      font-size: tokens.font-size('xs');
      color: tokens.color('text-secondary');
    }

    &__input {
      position: absolute;
      width: 0;
      height: 0;
      opacity: 0;
      overflow: hidden;
    }

    &__files {
      display: flex;
      flex-direction: column;
      gap: tokens.space('xs');
      margin-top: tokens.space('sm');
      list-style: none !important;
      padding: 0 !important;
    }

    &__file {
      display: flex;
      align-items: center;
      gap: tokens.space('sm');
      padding: tokens.space('sm') tokens.space('md');
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
      font-size: tokens.font-size('sm');
      list-style: none;
      margin: 0;
      transition: background-color tokens.duration('fast') tokens.ease('ease');

      &::before,
      &::marker {
        content: none;
      }

      &:hover {
        background: tokens.color('surface-alt');
      }
    }

    &__file-icon {
      color: tokens.color('success');
      flex-shrink: 0;
    }

    &__filename {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: tokens.color('text');
      font-weight: tokens.font-weight('medium');
    }

    &__filesize {
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      white-space: nowrap;
    }

    &__uploads {
      display: flex;
      flex-direction: column;
      gap: tokens.space('xs');
      margin: tokens.space('sm') 0 0;
      padding: 0;
      list-style: none;
    }

    &__upload {
      display: flex;
      flex-direction: column;
      gap: tokens.space('xs');
      margin: 0;
      padding: tokens.space('sm') tokens.space('md');
      background: tokens.color('surface');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('md');
      font-size: tokens.font-size('sm');
      list-style: none;

      &::before,
      &::marker {
        content: none;
      }

      &--error {
        border-color: tokens.color('error');
      }

      // Takes over the focus of a retry button that disappears.
      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }

    &__upload-head,
    &__upload-error-row {
      display: flex;
      align-items: center;
      gap: tokens.space('sm');
    }

    &__upload-status {
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('xs');
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    &__upload-error {
      flex: 1;
      margin: 0;
      color: tokens.color('error');
      font-size: tokens.font-size('xs');
    }

    &__retry {
      position: relative; // holds the hidden label
      flex-shrink: 0;
      padding: tokens.space('xs') tokens.space('sm');
      border: 1px solid tokens.color('border-medium');
      border-radius: tokens.radius('sm');
      background: tokens.color('surface');
      color: tokens.color('text');
      font: inherit;
      font-size: tokens.font-size('xs');
      cursor: pointer;

      &:hover {
        border-color: tokens.color('primary');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }

    &__remove {
      background: none;
      border: none;
      cursor: pointer;
      color: tokens.color('text-secondary');
      font-size: tokens.font-size('sm');
      padding: tokens.space('xs');
      border-radius: tokens.radius('sm');
      line-height: 1;
      transition: color tokens.duration('fast') tokens.ease('ease');

      &:hover {
        color: tokens.color('error');
      }

      &:focus-visible {
        outline: 2px solid tokens.color('focus-ring');
        outline-offset: 2px;
      }
    }
  }
</style>
