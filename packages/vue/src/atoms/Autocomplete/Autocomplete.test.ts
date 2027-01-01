import { afterEach, describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { h, nextTick, ref } from 'vue';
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

  it.each([
    [{ loading: true }, 'Searching…'],
    [{ suggestions: [] }, 'No results'],
  ])('reads out %o, and has no list without options', async (props, text) => {
    const wrapper = mount(Autocomplete, {
      props: { modelValue: 'Ve', suggestions, ...props },
    });
    const status = wrapper.find('[role="status"]');
    expect(status.text()).toBe('');
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find('[role="status"]').element).toBe(status.element);
    expect(status.text()).toBe(text);
    expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
    expect(wrapper.find('input').attributes('aria-expanded')).toBe('false');
    expect(wrapper.find('input').attributes('aria-controls')).toBeUndefined();

    await wrapper.setProps({ loading: false, suggestions });
    expect(status.text()).toBe('');
    expect(wrapper.find('[role="listbox"]').exists()).toBe(true);
  });

  it('opens again with a click after Escape and after a choice', async () => {
    const wrapper = mount(Autocomplete, {
      props: { modelValue: 'Ve', suggestions },
    });
    const input = wrapper.find('input');
    const isOpen = () => wrapper.find('[role="listbox"]').exists();
    await input.trigger('focus');
    await input.trigger('keydown', { key: 'Escape' });
    expect(isOpen()).toBe(false);
    await input.trigger('click');
    expect(isOpen()).toBe(true);

    await wrapper.find('[role="option"]').trigger('mousedown');
    expect(isOpen()).toBe(false);
    await input.trigger('click');
    expect(isOpen()).toBe(true);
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

  describe('leaving the field', () => {
    afterEach(() => vi.useRealTimers());

    async function leave() {
      const w = mount(Autocomplete, {
        props: { modelValue: 'Vest', suggestions },
        attachTo: document.body,
      });
      const input = w.find('input');
      input.element.focus();
      await nextTick();
      expect(input.attributes('aria-expanded')).toBe('true');
      vi.useFakeTimers();
      input.element.blur();
      return { w, input };
    }

    it('closes the list, with time for a click on an option', async () => {
      const { w, input } = await leave();
      vi.advanceTimersByTime(199);
      await nextTick();
      expect(input.attributes('aria-expanded')).toBe('true');
      vi.advanceTimersByTime(1);
      await nextTick();
      expect(input.attributes('aria-expanded')).toBe('false');
      w.unmount();
    });

    it('leaves nothing waiting when it is removed meanwhile', async () => {
      const { w } = await leave();
      expect(vi.getTimerCount()).toBe(1);
      w.unmount();
      expect(vi.getTimerCount()).toBe(0);
    });

    it('leaves nothing waiting when it is removed with focus', async () => {
      const onBlur = vi.fn();
      const shown = ref(true);
      const w = mount(
        () =>
          h('div', [
            shown.value
              ? h(Autocomplete, { modelValue: 'Vest', suggestions, onBlur })
              : null,
          ]),
        { attachTo: document.body },
      );
      const input = w.find('input').element;
      input.focus();
      await nextTick();
      vi.useFakeTimers();
      // Some browsers send blur while the element is being taken out.
      const parent = w.find('.gt-autocomplete').element.parentElement!;
      const removeChild = parent.removeChild.bind(parent);
      parent.removeChild = node => {
        input.blur();
        return removeChild(node);
      };
      shown.value = false;
      await nextTick();
      expect(onBlur).toHaveBeenCalledOnce();
      expect(vi.getTimerCount()).toBe(0);
      w.unmount();
    });
  });

  it('empties itself with its button, and keeps the focus', async () => {
    const w = mount(Autocomplete, {
      props: { modelValue: 'Vest', suggestions, clearable: true },
      attachTo: document.body,
    });
    await w.find('[aria-label="Clear"]').trigger('click');
    expect(w.emitted('update:modelValue')).toEqual([['']]);
    expect(w.emitted('search')).toEqual([['']]);
    expect(w.emitted('clear')).toHaveLength(1);
    expect(document.activeElement).toBe(w.find('input').element);

    await w.setProps({ modelValue: '' });
    expect(w.find('[aria-label="Clear"]').exists()).toBe(false);
    w.unmount();
  });

  it('says that the search failed, and Enter tries again', async () => {
    const w = mount(Autocomplete, {
      props: { modelValue: 'Vest', suggestions, failed: true },
    });
    const input = w.find('input');
    await input.trigger('input');
    expect(w.find('[role="alert"]').text()).toBe('The search failed');
    expect(w.findAll('[role="option"]')).toHaveLength(0);
    expect(input.attributes('aria-controls')).toBeUndefined();

    const before = w.emitted('search')!.length;
    await input.trigger('keydown', { key: 'Enter' });
    expect(w.emitted('search')).toHaveLength(before + 1);
    expect(w.emitted('select')).toBeUndefined();
  });

  it('marks text as written, not as a pattern', async () => {
    const w = mount(Autocomplete, {
      props: {
        modelValue: 'a.',
        suggestions: [{ value: '1', label: 'Aa. <b>a.</b>' }],
        mark: 'a.',
      },
    });
    await w.find('input').trigger('input');
    expect(w.findAll('mark').map(mark => mark.text())).toEqual(['a.', 'a.']);
    expect(w.find('[role="option"]').text()).toContain('Aa. <b>a.</b>');
  });

  it('keeps what is under the list out of the listbox', async () => {
    const w = mount(Autocomplete, {
      props: { modelValue: 'Vest', suggestions },
      slots: { foot: 'The first 3 of 80' },
    });
    await w.find('input').trigger('input');
    expect(w.find('[role="listbox"]').text()).not.toContain('of 80');
    expect(w.find('[role="status"]').text()).toBe('The first 3 of 80');
  });

  it('makes room for what comes under the list later', async () => {
    const more = ref(false);
    const w = mount(() =>
      h(
        Autocomplete,
        { modelValue: 'Vest', suggestions },
        more.value ? { foot: () => 'More' } : {},
      ),
    );
    await w.find('input').trigger('input');
    expect(w.find(`.${BASE}__list`).exists()).toBe(false);
    more.value = true;
    await nextTick();
    expect(w.find(`.${BASE}__list`).exists()).toBe(true);
  });
});
