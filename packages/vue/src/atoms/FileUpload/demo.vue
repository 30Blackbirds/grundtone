<script setup lang="ts">
  import { ref } from 'vue';
  import GTFileUpload from './FileUpload.vue';
  import type { FileUploadProgress } from './types';
  import { useToast } from '../../composables/useToast';

  const toast = useToast();

  const uploads = ref<FileUploadProgress[]>([
    { id: 1, name: 'harbour.jpg', progress: 0.45 },
    { id: 2, name: 'report.pdf', progress: 1 },
    {
      id: 3,
      name: 'video.mov',
      progress: 0.2,
      error: 'Forbindelsen blev afbrudt',
    },
    {
      id: 4,
      name: 'concert.mov',
      progress: 0,
      error: 'Filen er for stor (maks 100 MB)',
      retryable: false,
    },
  ]);

  function onRetry(id: string | number) {
    uploads.value = uploads.value.map(u =>
      u.id === id ? { ...u, error: undefined, progress: 0.6 } : u,
    );
  }

  function onError(msg: string) {
    toast.error(msg, { icon: 'alert-circle' });
  }
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Basic</h3>
      <div class="gt-demo__stack">
        <GTFileUpload
          label="Vedhæft fil"
          help-text="PDF, JPG eller PNG. Maks 5MB."
          accept=".pdf,.jpg,.jpeg,.png"
          :max-size="5 * 1024 * 1024"
          @error="onError"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Multiple</h3>
      <div class="gt-demo__stack">
        <GTFileUpload
          label="Dokumenter"
          help-text="Upload op til 10 filer"
          multiple
          :max-size="10 * 1024 * 1024"
          @error="onError"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Only a button</h3>
      <div class="gt-demo__stack">
        <GTFileUpload
          compact
          label="Logo"
          help-text="PNG or SVG, at most 2 MB"
          button-text="Choose picture"
          accept="image/png,image/svg+xml"
          :max-size="2 * 1024 * 1024"
          @error="onError"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Upload progress</h3>
      <div class="gt-demo__stack">
        <GTFileUpload
          label="Billeder"
          multiple
          :uploads="uploads"
          @retry="onRetry"
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Error</h3>
      <div class="gt-demo__stack">
        <GTFileUpload
          label="Bilag"
          error-text="Du skal vedhæfte mindst én fil"
          required
        />
      </div>
    </section>

    <section class="gt-demo__section">
      <h3>Disabled</h3>
      <div class="gt-demo__stack">
        <GTFileUpload label="Fil" disabled />
      </div>
    </section>
  </div>
</template>

<style lang="scss">
  .gt-demo__stack {
    display: flex;
    flex-direction: column;
    gap: tokens.space('sm');
    max-width: 400px;
  }
</style>
