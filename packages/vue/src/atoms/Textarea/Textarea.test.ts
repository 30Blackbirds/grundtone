import { afterEach, describe, it, expect, vi } from 'vitest';
import { nextTick } from 'vue';
import { flushPromises, mount } from '@vue/test-utils';
import { people } from '../../../../../fixtures/rockfaker';
import { violations } from '../../../test/axe';
import Textarea from './Textarea.vue';

describe('Textarea', () => {
  it('renders textarea element', () => {
    const wrapper = mount(Textarea);
    expect(wrapper.find('textarea').exists()).toBe(true);
  });

  it('has textarea class', () => {
    const wrapper = mount(Textarea);
    expect(wrapper.find('textarea').classes()).toContain('gt-textarea');
  });

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(Textarea, { props: { modelValue: '' } });
    await wrapper.find('textarea').setValue('hello');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['hello']);
  });

  it('renders modelValue', () => {
    const wrapper = mount(Textarea, { props: { modelValue: 'test' } });
    expect(
      (wrapper.find('textarea').element as unknown as { value: string }).value,
    ).toBe('test');
  });

  it('renders label', () => {
    const wrapper = mount(Textarea, {
      props: { label: 'Comments', id: 'c' },
    });
    const label = wrapper.find('label');
    expect(label.text()).toBe('Comments');
    expect(label.attributes('for')).toBe('c');
  });

  it('renders help text', () => {
    const wrapper = mount(Textarea, {
      props: { helpText: 'Enter details', id: 'h' },
    });
    expect(wrapper.find('.gt-input-hint').text()).toBe('Enter details');
  });

  it('renders error text', () => {
    const wrapper = mount(Textarea, {
      props: { errorText: 'Required', id: 'e' },
    });
    const error = wrapper.find('.gt-input-error');
    expect(error.text()).toBe('Required');
    expect(error.attributes('role')).toBe('alert');
    expect(wrapper.find('textarea').classes()).toContain('gt-textarea--error');
  });

  it('error replaces help text', () => {
    const wrapper = mount(Textarea, {
      props: { helpText: 'Help', errorText: 'Error' },
    });
    expect(wrapper.find('.gt-input-error').exists()).toBe(true);
    expect(wrapper.find('.gt-input-hint').exists()).toBe(false);
  });

  it('sets rows', () => {
    const wrapper = mount(Textarea, { props: { rows: 8 } });
    expect(wrapper.find('textarea').attributes('rows')).toBe('8');
  });

  it('defaults to 4 rows', () => {
    const wrapper = mount(Textarea);
    expect(wrapper.find('textarea').attributes('rows')).toBe('4');
  });

  it('sets disabled state', () => {
    const wrapper = mount(Textarea, { props: { disabled: true } });
    expect(wrapper.find('textarea').attributes('disabled')).toBeDefined();
    expect(wrapper.find('textarea').classes()).toContain(
      'gt-textarea--disabled',
    );
  });

  it('sets readonly state', () => {
    const wrapper = mount(Textarea, { props: { readonly: true } });
    expect(wrapper.find('textarea').attributes('readonly')).toBeDefined();
  });

  it('sets required', () => {
    const wrapper = mount(Textarea, { props: { required: true } });
    expect(wrapper.find('textarea').attributes('aria-required')).toBe('true');
  });

  it('renders placeholder', () => {
    const wrapper = mount(Textarea, { props: { placeholder: 'Type here' } });
    expect(wrapper.find('textarea').attributes('placeholder')).toBe(
      'Type here',
    );
  });

  // Character count
  it('shows character count when maxChars set', () => {
    const wrapper = mount(Textarea, {
      props: { modelValue: '', maxChars: 100 },
    });
    expect(wrapper.find('.gt-textarea-count').text()).toContain(
      '100 characters remaining',
    );
  });

  it('counts remaining characters', () => {
    const wrapper = mount(Textarea, {
      props: { modelValue: 'hello', maxChars: 10 },
    });
    expect(wrapper.find('.gt-textarea-count').text()).toContain(
      '5 characters remaining',
    );
  });

  it('shows over-limit message', () => {
    const wrapper = mount(Textarea, {
      props: { modelValue: 'hello world!', maxChars: 5 },
    });
    const count = wrapper.find('.gt-textarea-count');
    expect(count.classes()).toContain('gt-textarea-count--over');
    expect(count.text()).toContain('7 characters over the limit');
  });

  it.each([
    [4, '1 character remaining'],
    [6, '1 character over the limit'],
  ])('writes one character in the singular (%i typed)', (length, text) => {
    const wrapper = mount(Textarea, {
      props: { modelValue: 'x'.repeat(length), maxChars: 5 },
    });
    expect(wrapper.find('.gt-textarea-count').text()).toBe(text);
  });

  it.each([
    ['abc', '2 left of 5'],
    ['abcdefg', '2 past 5'],
  ])('uses the counter texts given (%s)', (modelValue, text) => {
    const wrapper = mount(Textarea, {
      props: {
        modelValue,
        maxChars: 5,
        counterText: (n: number, max: number) => `${n} left of ${max}`,
        overLimitText: (n: number, max: number) => `${n} past ${max}`,
      },
    });
    expect(wrapper.find('.gt-textarea-count').text()).toBe(text);
  });

  it('applies error styling when over limit', () => {
    const wrapper = mount(Textarea, {
      props: { modelValue: 'hello world', maxChars: 5 },
    });
    expect(wrapper.find('textarea').classes()).toContain('gt-textarea--error');
  });

  it('does not show character count without maxChars', () => {
    const wrapper = mount(Textarea);
    expect(wrapper.find('.gt-textarea-count').exists()).toBe(false);
  });

  // aria-describedby
  it('sets aria-describedby', () => {
    const wrapper = mount(Textarea, {
      props: { helpText: 'Help', id: 'test' },
    });
    expect(wrapper.find('textarea').attributes('aria-describedby')).toBe(
      'test-desc',
    );
  });
});

describe('Textarea — attributes', () => {
  it('puts attributes on the text area, and keeps the field ones on the frame', async () => {
    const onKeydown = vi.fn();
    const wrapper = mount(Textarea, {
      props: { helpText: 'Help', id: 't' },
      attrs: {
        class: 'mine',
        style: 'margin: 1px',
        'data-testid': 'field',
        onKeydown,
        maxlength: '40',
        spellcheck: 'false',
        'aria-controls': 'list',
        'aria-describedby': 'other',
      },
    });
    const area = wrapper.find('textarea');
    expect(area.attributes()).toMatchObject({
      maxlength: '40',
      spellcheck: 'false',
      'aria-controls': 'list',
      'aria-describedby': 't-desc other',
    });
    expect(wrapper.classes()).toEqual(['gt-input-field', 'mine']);
    expect(wrapper.attributes('data-testid')).toBe('field');
    expect(wrapper.attributes('style')).toContain('margin: 1px');
    expect(area.classes()).not.toContain('mine');
    expect(area.attributes('data-testid')).toBeUndefined();
    expect(wrapper.attributes('aria-controls')).toBeUndefined();
    await area.trigger('keydown', { key: 'a' });
    expect(onKeydown).toHaveBeenCalledTimes(1);
  });

  it('takes an attribute that comes later', async () => {
    const wrapper = mount(Textarea);
    await wrapper.setProps({ 'aria-label': 'Notes' } as object);
    expect(wrapper.find('textarea').attributes('aria-label')).toBe('Notes');
  });
});

describe('Textarea — suggestions', () => {
  const suggestions = people.slice(0, 6).map(({ fullName, email }) => ({
    value: email,
    label: fullName,
    description: email,
  }));
  const [first, second] = suggestions as [
    (typeof suggestions)[0],
    (typeof suggestions)[0],
  ];

  function field(props: object = {}, slots = {}) {
    const wrapper = mount(Textarea, {
      props: {
        label: 'Comment',
        id: 't',
        suggestions,
        'onUpdate:modelValue': (modelValue: string) =>
          wrapper.setProps({ modelValue }),
        ...props,
      },
      slots,
      attachTo: document.body,
    });
    const area = wrapper.find('textarea');
    const el = area.element as HTMLTextAreaElement;
    return {
      wrapper,
      area,
      el,
      async type(value: string, caret = value.length) {
        el.focus();
        el.value = value;
        el.setSelectionRange(caret, caret);
        await area.trigger('input');
        await nextTick();
      },
      async press(key: string, more = {}) {
        const event = new KeyboardEvent('keydown', {
          key,
          bubbles: true,
          cancelable: true,
          ...more,
        });
        el.dispatchEvent(event);
        await flushPromises();
        return event;
      },
      labels: () =>
        wrapper
          .findAll('[role="option"] .gt-autocomplete__option-label')
          .map(o => o.text()),
      active: () => wrapper.find('[aria-selected="true"]'),
    };
  }
  afterEach(() => (document.body.innerHTML = ''));

  it('opens at the trigger with all, and searches the words of a name', async () => {
    const { type, labels, area, active, wrapper } = field();
    await type('Hi ');
    expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
    expect(area.attributes('aria-controls')).toBeUndefined();
    await type('Hi @');
    expect(labels()).toEqual(suggestions.map(s => s.label));
    expect(area.attributes()).toMatchObject({
      'aria-autocomplete': 'list',
      'aria-controls': wrapper.find('[role="listbox"]').attributes('id'),
      'aria-activedescendant': active().attributes('id'),
    });
    const last = second.label.split(' ').at(-1)!;
    await type(`Hi @${last.slice(0, 4).toUpperCase()}`);
    expect(labels()).toContain(second.label);
    expect(await violations(wrapper.element)).toEqual([]);
    await type('Hi @xyzzy');
    expect(labels()).toEqual([]);
  });

  it.each(['mail@', 'Hi @ ', 'no'])('stays closed for "%s"', async text => {
    const { type, labels } = field();
    await type(text);
    expect(labels()).toEqual([]);
  });

  it.each(['Enter', 'Tab'])('puts the chosen one in with %s', async key => {
    const { type, press, el, wrapper, labels } = field();
    await type('Hi @ and bye', 4);
    await press('ArrowDown');
    expect((await press(key)).defaultPrevented).toBe(true);
    expect(el.value).toBe(`Hi @${second.label} and bye`);
    expect(el.selectionStart).toBe(`Hi @${second.label} `.length);
    expect(document.activeElement).toBe(el);
    expect(wrapper.emitted('select')).toEqual([[second]]);
    expect(labels()).toEqual([]);
    // The keys are the text's own again.
    expect((await press(key)).defaultPrevented).toBe(false);
  });

  it('goes round with the arrow keys and back to the top in a new search', async () => {
    const { type, press, active } = field();
    await type('@');
    await press('ArrowUp');
    expect(active().text()).toContain(suggestions.at(-1)!.label);
    await press('ArrowDown');
    expect(active().text()).toContain(first.label);
    await press('ArrowDown');
    await type(`@${first.label[0]}`);
    expect(active().attributes('id')).toBe('t-opt-0');
  });

  it('leaves Shift+Enter, Shift+Tab and half-written characters alone', async () => {
    const { type, press, labels } = field();
    await type('@');
    for (const event of [
      await press('Enter', { shiftKey: true }),
      await press('Tab', { shiftKey: true }),
      await press('Enter', { isComposing: true }),
    ])
      expect(event.defaultPrevented).toBe(false);
    expect(labels()).toHaveLength(suggestions.length);
  });

  it('closes with Escape, for the list only, until more is written', async () => {
    const { type, press, labels, area } = field();
    const outside = vi.fn();
    document.body.addEventListener('keydown', outside);
    await type('@');
    await press('Escape');
    await area.trigger('keyup', { key: 'Escape' });
    expect(labels()).toEqual([]);
    expect(outside).not.toHaveBeenCalled();
    await press('Escape');
    expect(outside).toHaveBeenCalledTimes(1);
    document.body.removeEventListener('keydown', outside);
    await type(`@${first.label[0]}`);
    expect(labels()).toContain(first.label);
  });

  it('closes when the field is left', async () => {
    const { type, labels, el } = field();
    await type('@');
    el.blur();
    await nextTick();
    expect(labels()).toEqual([]);
  });

  it('takes a trigger, a name for the list and a slot', async () => {
    const { type, wrapper } = field(
      { trigger: '#', suggestionsLabel: 'Personer' },
      {
        suggestion:
          '<template #suggestion="{ suggestion }"><b>{{ suggestion.value }}</b></template>',
      },
    );
    await type('@');
    expect(wrapper.find('[role="listbox"]').exists()).toBe(false);
    await type('#');
    const list = wrapper.find('[role="listbox"]');
    expect(list.attributes('aria-label')).toBe('Personer');
    expect(list.find('b').text()).toBe(first.value);
  });

  it('is a plain text area without suggestions, and when it is read only', async () => {
    const plain = field({ suggestions: undefined });
    await plain.type('@');
    expect(plain.labels()).toEqual([]);
    expect(plain.area.attributes('aria-autocomplete')).toBeUndefined();
    const locked = field({ readonly: true, modelValue: '@' });
    locked.el.focus();
    await nextTick();
    expect(locked.labels()).toEqual([]);
  });
});
