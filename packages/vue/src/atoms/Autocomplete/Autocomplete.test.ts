import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import Autocomplete from './Autocomplete.vue';

const BASE = 'gt-autocomplete';
const INPUT = 'gt-input';

const suggestions = [
  { value: '1', label: 'Vesterbrogade 1, 1620 København V' },
  { value: '2', label: 'Vesterbrogade 2, 1620 København V' },
  { value: '3', label: 'Vesterbrogade 3, 1620 København V' },
];

describe('Autocomplete', () => {
  it('renders with base class', () => {
    const wrapper = mount(Autocomplete);
    expect(wrapper.find(`.${BASE}`).exists()).toBe(true);
  });

  it('renders native input with role="combobox"', () => {
    const wrapper = mount(Autocomplete);
    expect(wrapper.find('input').attributes('role')).toBe('combobox');
  });

  it('renders label', () => {
    const wrapper = mount(Autocomplete, {
      props: { label: 'Address' },
    });
    expect(wrapper.find('label').text()).toContain('Address');
  });

  it('renders help text', () => {
    const wrapper = mount(Autocomplete, {
      props: { helpText: 'Start typing' },
    });
    expect(wrapper.text()).toContain('Start typing');
  });

  it('renders error text with role="alert"', () => {
    const wrapper = mount(Autocomplete, {
      props: { errorText: 'Required' },
    });
    expect(wrapper.find('[role="alert"]').text()).toBe('Required');
    expect(wrapper.find('input').classes()).toContain(`${INPUT}--error`);
  });

  it('dropdown is hidden by default', () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions },
    });
    expect(wrapper.find(`.${BASE}__dropdown`).exists()).toBe(false);
  });

  it('shows dropdown on input with sufficient chars', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve', minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find(`.${BASE}__dropdown`).exists()).toBe(true);
  });

  it('renders all suggestions', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve', minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.findAll(`.${BASE}__option`)).toHaveLength(3);
  });

  it('shows loading state', async () => {
    const wrapper = mount(Autocomplete, {
      props: { loading: true, modelValue: 'Ve', minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find(`.${BASE}__loading`).exists()).toBe(true);
  });

  it('shows no results text', async () => {
    const wrapper = mount(Autocomplete, {
      props: {
        suggestions: [],
        modelValue: 'Ve',
        minChars: 2,
        noResultsText: 'Nothing found',
      },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find(`.${BASE}__empty`).text()).toBe('Nothing found');
  });

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(Autocomplete);
    await wrapper.find('input').setValue('test');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['test']);
  });

  it('emits search on input', async () => {
    const wrapper = mount(Autocomplete);
    await wrapper.find('input').setValue('test');
    expect(wrapper.emitted('search')?.[0]).toEqual(['test']);
  });

  it('emits select on option click', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve', minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    await wrapper.findAll(`.${BASE}__option`)[1].trigger('mousedown');
    expect(wrapper.emitted('select')?.[0]).toEqual([suggestions[1]]);
  });

  it('renders suggestion description', async () => {
    const withDesc = [
      { value: '1', label: 'Address', description: '1620 København' },
    ];
    const wrapper = mount(Autocomplete, {
      props: { suggestions: withDesc, modelValue: 'Ad', minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find(`.${BASE}__option-description`).text()).toBe(
      '1620 København',
    );
  });

  it('has aria-expanded', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve', minChars: 2 },
    });
    expect(wrapper.find('input').attributes('aria-expanded')).toBe('false');
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find('input').attributes('aria-expanded')).toBe('true');
  });

  it('dropdown has role="listbox"', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve', minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find(`.${BASE}__dropdown`).attributes('role')).toBe(
      'listbox',
    );
  });

  it('options have role="option"', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve', minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find(`.${BASE}__option`).attributes('role')).toBe('option');
  });

  it('disabled state', () => {
    const wrapper = mount(Autocomplete, {
      props: { disabled: true },
    });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('has autocomplete="off"', () => {
    const wrapper = mount(Autocomplete);
    expect(wrapper.find('input').attributes('autocomplete')).toBe('off');
  });

  it('defaults to md size', () => {
    const wrapper = mount(Autocomplete);
    expect(wrapper.find('input').classes()).toContain(`${INPUT}--md`);
  });

  it('draws a suggestion with the slot, and still chooses it', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve' },
      slots: { suggestion: ({ suggestion }) => h('b', suggestion.value) },
    });
    await wrapper.find('input').trigger('focus');
    const options = wrapper.findAll('[role="option"]');
    expect(options.map(o => o.element.innerHTML)).toEqual([
      '<b>1</b>',
      '<b>2</b>',
      '<b>3</b>',
    ]);
    await options[1]!.trigger('mousedown');
    expect(wrapper.emitted('select')).toEqual([[suggestions[1]]]);
  });

  it('opens again with an arrow after Escape', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, modelValue: 'Ve' },
    });
    const input = wrapper.find('input');
    const list = () => wrapper.find(`.${BASE}__dropdown`).exists();
    await input.trigger('focus');
    await input.trigger('keydown', { key: 'Escape' });
    expect(list()).toBe(false);
    await input.trigger('keydown', { key: 'ArrowDown' });
    expect(list()).toBe(true);
    await input.trigger('keydown', { key: 'Escape' });
    await wrapper.setProps({ modelValue: '' });
    await input.trigger('keydown', { key: 'ArrowDown' });
    expect(list()).toBe(false);
  });

  it('starts at the first suggestion with autoHighlight, not while loading', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, minChars: 0, autoHighlight: true },
    });
    const input = wrapper.find('input');
    const active = () => input.attributes('aria-activedescendant');
    await input.trigger('focus');
    expect(active()).toMatch(/-opt-0$/);
    await wrapper.setProps({ loading: true });
    expect(active()).toBeUndefined();
    await wrapper.setProps({ loading: false });
    expect(active()).toMatch(/-opt-0$/);
    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('select')).toEqual([[suggestions[0]]]);
  });

  it('leaves Enter to an input method', async () => {
    const wrapper = mount(Autocomplete, {
      props: { suggestions, minChars: 0, autoHighlight: true },
    });
    await wrapper.find('input').trigger('focus');
    await wrapper
      .find('input')
      .trigger('keydown', { key: 'Enter', isComposing: true });
    expect(wrapper.emitted('select')).toBeUndefined();
  });
});
