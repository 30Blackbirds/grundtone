import { afterEach, describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import SearchField from './SearchField.vue';
import { violations } from '../../../test/axe';
import { bands } from '../../../../../fixtures/rockfaker';

describe('SearchField', () => {
  it('renders input and submit button', () => {
    const wrapper = mount(SearchField);
    expect(wrapper.find('.gt-search-field__input').exists()).toBe(true);
    expect(wrapper.find('.gt-search-field__button').exists()).toBe(true);
  });

  it('input has type="search"', () => {
    const wrapper = mount(SearchField);
    expect(wrapper.find('input').attributes('type')).toBe('search');
  });

  it('button has type="submit"', () => {
    const wrapper = mount(SearchField);
    expect(wrapper.find('button').attributes('type')).toBe('submit');
  });

  it('wrapper is a form with role="search"', () => {
    const wrapper = mount(SearchField);
    expect(wrapper.find('form').exists()).toBe(true);
    expect(wrapper.find('form').attributes('role')).toBe('search');
  });

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(SearchField, { props: { modelValue: '' } });
    await wrapper.find('input').setValue('test');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['test']);
  });

  it('emits submit on form submit', async () => {
    const wrapper = mount(SearchField, { props: { modelValue: 'query' } });
    await wrapper.find('form').trigger('submit');
    expect(wrapper.emitted('submit')![0]).toEqual(['query']);
  });

  it('renders placeholder', () => {
    const wrapper = mount(SearchField, {
      props: { placeholder: 'Search here...' },
    });
    expect(wrapper.find('input').attributes('placeholder')).toBe(
      'Search here...',
    );
  });

  it('defaults placeholder to Søg...', () => {
    const wrapper = mount(SearchField);
    expect(wrapper.find('input').attributes('placeholder')).toBe('Search…');
  });

  it('applies disabled state', () => {
    const wrapper = mount(SearchField, { props: { disabled: true } });
    expect(wrapper.find('.gt-search-field--disabled').exists()).toBe(true);
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
  });

  it('has sr-only label', () => {
    const wrapper = mount(SearchField, { props: { label: 'Search site' } });
    const label = wrapper.find('.sr-only');
    expect(label.exists()).toBe(true);
    expect(label.text()).toBe('Search site');
  });

  it('button has aria-label', () => {
    const wrapper = mount(SearchField, {
      props: { buttonLabel: 'Find' },
    });
    expect(wrapper.find('button').attributes('aria-label')).toBe('Find');
  });

  // Sizes
  it.each(['sm', 'md', 'lg'] as const)('renders %s size', size => {
    const wrapper = mount(SearchField, { props: { size } });
    expect(wrapper.find('form').classes()).toContain(
      `gt-search-field--${size}`,
    );
  });

  it('has inputmode="search"', () => {
    const wrapper = mount(SearchField);
    expect(wrapper.find('input').attributes('inputmode')).toBe('search');
  });

  // Suggestions
  it('shows suggestions when provided and input has enough chars', async () => {
    const wrapper = mount(SearchField, {
      props: {
        modelValue: 'te',
        suggestions: [
          { value: 'test', label: 'Test' },
          { value: 'team', label: 'Team' },
        ],
        minChars: 2,
      },
    });
    await wrapper.find('input').trigger('focus');
    expect(wrapper.find('.gt-search-field__suggestions').exists()).toBe(true);
    expect(wrapper.findAll('.gt-search-field__suggestion')).toHaveLength(2);
  });

  it('does not show suggestions when input is too short', () => {
    const wrapper = mount(SearchField, {
      props: {
        modelValue: 't',
        suggestions: [{ value: 'test', label: 'Test' }],
        minChars: 2,
      },
    });
    expect(wrapper.find('.gt-search-field__suggestions').exists()).toBe(false);
  });

  it('says so in readable text when nothing matches', async () => {
    const wrapper = mount(SearchField, {
      props: { modelValue: 'zzz', suggestions: [], minChars: 2 },
    });
    await wrapper.find('input').trigger('focus');
    const line = wrapper.find('.gt-search-field__no-results');
    expect(line.text()).not.toBe('');
    expect(line.attributes('style')).toBeUndefined();
    expect(wrapper.find('.gt-search-field__suggestion').exists()).toBe(false);
  });

  it('does not show suggestions when none provided', () => {
    const wrapper = mount(SearchField, {
      props: { modelValue: 'test' },
    });
    expect(wrapper.find('.gt-search-field__suggestions').exists()).toBe(false);
  });

  describe('debounce', () => {
    afterEach(() => vi.useRealTimers());

    it('emits update:modelValue only after a pause in typing', async () => {
      vi.useFakeTimers();
      const w = mount(SearchField, { props: { debounce: 300 } });
      const input = w.find('input');
      await input.setValue('r');
      vi.advanceTimersByTime(200);
      await input.setValue('ro');
      vi.advanceTimersByTime(200);
      expect(w.emitted('update:modelValue')).toBeUndefined();
      // The field itself shows every keystroke.
      expect((input.element as HTMLInputElement).value).toBe('ro');
      vi.advanceTimersByTime(100);
      expect(w.emitted('update:modelValue')).toEqual([['ro']]);
    });

    it('submits at once with the typed text and drops the pending update', async () => {
      vi.useFakeTimers();
      const w = mount(SearchField, { props: { debounce: 300 } });
      await w.find('input').setValue('rock');
      await w.find('form').trigger('submit');
      expect(w.emitted('update:modelValue')).toEqual([['rock']]);
      expect(w.emitted('submit')).toEqual([['rock']]);
      vi.advanceTimersByTime(300);
      expect(w.emitted('update:modelValue')).toHaveLength(1);
    });

    it('emits a cleared field at once, and no stale value later', async () => {
      vi.useFakeTimers();
      const w = mount(SearchField, {
        props: { modelValue: 'a', debounce: 300 },
      });
      const input = w.find('input');
      await input.setValue('ab');
      await input.setValue('');
      expect(w.emitted('update:modelValue')).toEqual([['']]);
      vi.advanceTimersByTime(300);
      expect(w.emitted('update:modelValue')).toEqual([['']]);
    });

    it('drops a pending update when the field unmounts', async () => {
      vi.useFakeTimers();
      const w = mount(SearchField, { props: { debounce: 300 } });
      await w.find('input').setValue('rock');
      w.unmount();
      vi.advanceTimersByTime(300);
      expect(w.emitted('update:modelValue')).toBeUndefined();
    });

    it('keeps emitting on every keystroke by default', async () => {
      const w = mount(SearchField);
      await w.find('input').setValue('a');
      await w.find('input').setValue('ab');
      expect(w.emitted('update:modelValue')).toEqual([['a'], ['ab']]);
    });

    it('shows a new modelValue from the parent', async () => {
      const w = mount(SearchField, {
        props: { modelValue: 'a', debounce: 300 },
      });
      await w.setProps({ modelValue: 'b' });
      expect((w.find('input').element as HTMLInputElement).value).toBe('b');
    });
  });

  describe('combobox', () => {
    const suggestions = bands
      .slice(0, 3)
      .map(({ name }) => ({ value: name, label: name }));
    const query = suggestions[0]!.value;
    const comboboxAttrs = [
      'role',
      'aria-autocomplete',
      'aria-expanded',
      'aria-controls',
      'aria-activedescendant',
    ];

    async function open(props: Record<string, unknown> = {}) {
      const wrapper = mount(SearchField, {
        props: { suggestions, ...props },
        attachTo: document.body,
      });
      const input = wrapper.get('input');
      await input.trigger('focus');
      await input.setValue(query);
      return { wrapper, input };
    }

    it('is a plain search input without suggestions', async () => {
      const { wrapper, input } = await open({ suggestions: undefined });
      for (const attr of comboboxAttrs) {
        expect(input.attributes(attr), attr).toBeUndefined();
      }
      expect(await violations(wrapper.element)).toEqual([]);
      wrapper.unmount();
    });

    it('is a closed combobox before anything is typed', () => {
      const wrapper = mount(SearchField, { props: { suggestions } });
      const input = wrapper.get('input');
      expect(input.attributes('role')).toBe('combobox');
      expect(input.attributes('aria-autocomplete')).toBe('list');
      expect(input.attributes('aria-expanded')).toBe('false');
      expect(input.attributes('aria-controls')).toBeUndefined();
    });

    it('points at the listbox and the highlighted option', async () => {
      const { wrapper, input } = await open();
      const listbox = wrapper.get('[role="listbox"]');
      expect(input.attributes('aria-expanded')).toBe('true');
      expect(input.attributes('aria-controls')).toBe(listbox.attributes('id'));
      expect(input.attributes('aria-activedescendant')).toBeUndefined();

      await input.trigger('keydown', { key: 'ArrowDown' });
      const active = wrapper.get('[aria-selected="true"]');
      expect(input.attributes('aria-activedescendant')).toBe(
        active.attributes('id'),
      );
      expect(await violations(wrapper.element)).toEqual([]);

      await input.trigger('keydown', { key: 'Escape' });
      expect(input.attributes('aria-expanded')).toBe('false');
      expect(input.attributes('aria-controls')).toBeUndefined();
      expect(input.attributes('aria-activedescendant')).toBeUndefined();
      wrapper.unmount();
    });
  });
});
