<script setup lang="ts">
  import { ref } from 'vue';
  import { bands } from '../../../../../fixtures/rockfaker';
  import GTTagInput from './TagInput.vue';

  const languages = ref(['da', 'en-GB']);
  const lineUp = ref(bands.slice(0, 2).map(band => band.name));

  const checkLanguage = (code: string) =>
    /^[a-z]{2}(-[A-Z]{2})?$/.test(code)
      ? undefined
      : `${code} is not a language code. Write da or en-GB.`;

  const suggestions = bands.map(({ name }) => ({ value: name, label: name }));
</script>

<template>
  <div class="gt-demo">
    <section class="gt-demo__section">
      <h3>Codes that are checked</h3>
      <GTTagInput
        v-model="languages"
        label="Languages"
        help-text="Write a code and press Enter, or paste several with commas between."
        :validate="checkLanguage"
        :max="5"
        shape="square"
      />
    </section>

    <section class="gt-demo__section">
      <h3>With suggestions</h3>
      <GTTagInput
        v-model="lineUp"
        label="Line-up"
        placeholder="Add a band"
        :suggestions="suggestions"
      />
    </section>

    <section class="gt-demo__section">
      <h3>Disabled</h3>
      <GTTagInput :model-value="languages" label="Languages" disabled />
    </section>
  </div>
</template>
