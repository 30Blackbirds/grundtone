import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Checkbox from './Checkbox.vue';
import { violations } from '../../../test/axe';
import { mountInForm } from '../../../test/form';

describe('Checkbox', () => {
  it('renders with label', () => {
    const wrapper = mount(Checkbox, { props: { label: 'Accept terms' } });
    expect(wrapper.find('.gt-choice__label').text()).toBe('Accept terms');
  });

  it('renders as checkbox type', () => {
    const wrapper = mount(Checkbox);
    expect(wrapper.find('input').attributes('type')).toBe('checkbox');
  });

  it('has gt-choice--checkbox class', () => {
    const wrapper = mount(Checkbox);
    expect(wrapper.find('.gt-choice--checkbox').exists()).toBe(true);
  });

  it('emits update:modelValue on change', async () => {
    const wrapper = mount(Checkbox, { props: { modelValue: false } });
    await wrapper.find('input').trigger('change');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([true]);
  });

  it('toggles checked state', async () => {
    const wrapper = mount(Checkbox, { props: { modelValue: true } });
    await wrapper.find('input').trigger('change');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([false]);
  });

  it('applies checked class when modelValue is true', () => {
    const wrapper = mount(Checkbox, { props: { modelValue: true } });
    expect(wrapper.find('.gt-choice--checked').exists()).toBe(true);
  });

  it('renders help text', () => {
    const wrapper = mount(Checkbox, {
      props: { label: 'Terms', helpText: 'Read the terms carefully' },
    });
    expect(wrapper.find('.gt-choice__hint').text()).toBe(
      'Read the terms carefully',
    );
  });

  it('applies disabled state', () => {
    const wrapper = mount(Checkbox, { props: { disabled: true } });
    expect(wrapper.find('.gt-choice--disabled').exists()).toBe(true);
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('does not emit when disabled', async () => {
    const wrapper = mount(Checkbox, {
      props: { modelValue: false, disabled: true },
    });
    await wrapper.find('input').trigger('change');
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('has to be checked before the form is sent when required', () => {
    expect(mountInForm(Checkbox, { required: true }).valid()).toBe(false);
    expect(
      mountInForm(Checkbox, { required: true, modelValue: true }).valid(),
    ).toBe(true);
    expect(mountInForm(Checkbox, {}).valid()).toBe(true);
  });

  it('shows an error instead of the help text, and reads it once', async () => {
    const wrapper = mount(Checkbox, {
      attachTo: document.body,
      props: {
        label: 'Terms',
        helpText: 'Read them',
        errorText: 'Accept them',
      },
    });
    const input = wrapper.find('input');
    const text = (attribute: string) =>
      document
        .getElementById(input.attributes(attribute)!)!
        .textContent!.trim();
    expect(wrapper.text()).not.toContain('Read them');
    expect(wrapper.classes()).toContain('gt-choice--error');
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(text('aria-labelledby')).toBe('Terms');
    expect(text('aria-describedby')).toBe('Accept them');
    expect(await violations(wrapper.element)).toEqual([]);

    await wrapper.setProps({ errorText: undefined });
    for (const name of ['invalid', 'labelledby', 'describedby'])
      expect(input.attributes(`aria-${name}`)).toBeUndefined();
    expect(wrapper.text()).toContain('Read them');
  });
});
