import { mount } from '@vue/test-utils';
import type { Component } from 'vue';

/** Mounts a field in a real form, to see what the form would send. */
export function mountInForm(
  component: Component,
  props: Record<string, unknown>,
) {
  const form = document.createElement('form');
  document.body.append(form);
  const wrapper = mount(component, { attachTo: form, props });
  return {
    wrapper,
    sent: () => [...new FormData(form).entries()],
    valid: () => form.checkValidity(),
  };
}
