<script setup lang="ts">
  const toast = useToast();
  const { value, errorText, touched, validate } = useField({
    validators: [required(), email()],
  });

  function submit() {
    touched.value = true;
    if (validate().isValid) toast.success(`Welcome, ${value.value}`);
  }
</script>

<template>
  <form novalidate @submit.prevent="submit">
    <GTStack>
      <GTInput
        v-model="value"
        label="Email"
        type="email"
        :error-text="errorText"
      />
      <GTButton type="submit">Sign up</GTButton>
    </GTStack>
  </form>
</template>
