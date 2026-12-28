import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import CheckboxGroup from './CheckboxGroup.vue';

const options = [
  { value: 'dk', label: 'Dansk' },
  { value: 'se', label: 'Svensk' },
  { value: 'other', label: 'Anden nationalitet' },
];

function mountCbGroup(props = {}) {
  return mount(CheckboxGroup, { props: { options, ...props } });
}

describe('CheckboxGroup', () => {
  it('never puts aria-required on the fieldset (not allowed there)', () => {
    for (const required of [true, false]) {
      const wrapper = mountCbGroup({ label: 'Nationalitet', required });
      expect(wrapper.find('fieldset').attributes('aria-required')).toBe(
        undefined,
      );
    }
  });

  it('does not put required on each checkbox (at least one is enough)', () => {
    const wrapper = mountCbGroup({ label: 'Nationalitet', required: true });
    for (const input of wrapper.findAll('input[type="checkbox"]')) {
      expect(input.attributes('required')).toBeUndefined();
    }
  });

  it('says in the legend that a choice is required', () => {
    const wrapper = mountCbGroup({ label: 'Nationalitet', required: true });
    const legend = wrapper.find('legend');
    expect(legend.find('[class$="__required"]').exists()).toBe(true);
    expect(legend.find('.sr-only').text()).toContain(
      'at least one must be selected',
    );
  });

  it('lets the required text be overridden', () => {
    const wrapper = mountCbGroup({
      label: 'Nationality',
      required: true,
      requiredLabel: 'choose at least one',
    });
    expect(wrapper.find('legend .sr-only').text()).toContain(
      'choose at least one',
    );
  });

  it('adds no required marker when not required', () => {
    const wrapper = mountCbGroup({ label: 'Nationalitet' });
    expect(wrapper.find('legend').text()).toBe('Nationalitet');
  });

  it('renders all options', () => {
    const wrapper = mountCbGroup();
    expect(wrapper.findAll('.gt-choice--checkbox')).toHaveLength(3);
  });

  it('renders as checkbox inputs', () => {
    const wrapper = mountCbGroup();
    wrapper.findAll('input').forEach(input => {
      expect(input.attributes('type')).toBe('checkbox');
    });
  });

  it('emits toggled value on change', async () => {
    const wrapper = mountCbGroup({ modelValue: [] });
    await wrapper.findAll('input')[1].trigger('change');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([['se']]);
  });

  it('removes value on uncheck', async () => {
    const wrapper = mountCbGroup({ modelValue: ['dk', 'se'] });
    await wrapper.findAll('input')[0].trigger('change');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([['se']]);
  });

  it('marks checked options', () => {
    const wrapper = mountCbGroup({ modelValue: ['dk', 'other'] });
    const choices = wrapper.findAll('.gt-choice--checkbox');
    expect(choices[0].classes()).toContain('gt-choice--checked');
    expect(choices[1].classes()).not.toContain('gt-choice--checked');
    expect(choices[2].classes()).toContain('gt-choice--checked');
  });

  it('renders group label', () => {
    const wrapper = mountCbGroup({ label: 'Nationalitet' });
    expect(wrapper.find('.gt-choice-group__legend').text()).toBe(
      'Nationalitet',
    );
  });

  it('renders help text', () => {
    const wrapper = mountCbGroup({ helpText: 'Vælg alle der passer' });
    expect(wrapper.find('.gt-choice-group__hint').text()).toBe(
      'Vælg alle der passer',
    );
  });

  it('renders error text', () => {
    const wrapper = mountCbGroup({ errorText: 'Vælg mindst én' });
    const error = wrapper.find('.gt-choice-group__error');
    expect(error.text()).toBe('Vælg mindst én');
    expect(error.attributes('role')).toBe('alert');
  });

  it('disables all when group disabled', () => {
    const wrapper = mountCbGroup({ disabled: true });
    wrapper.findAll('input').forEach(input => {
      expect(input.attributes('disabled')).toBeDefined();
    });
  });

  it('renders option hints', () => {
    const opts = [{ value: 'a', label: 'A', hint: 'Some hint' }];
    const wrapper = mount(CheckboxGroup, { props: { options: opts } });
    expect(wrapper.find('.gt-choice__hint').text()).toBe('Some hint');
  });
});
