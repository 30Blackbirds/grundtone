/**
 * Attributes that are not props belong to the control, where they work. What is
 * about the whole field stays on the element around it.
 */
import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { h, nextTick, reactive, type Component } from 'vue';
import {
  GTAddressInput,
  GTAutocomplete,
  GTCheckbox,
  GTDatePicker,
  GTFileUpload,
  GTInput,
  GTPasswordInput,
  GTSearchField,
  GTSelect,
  GTSlider,
  GTTagInput,
  GTTextarea,
  GTToggle,
} from './index';

const options = [{ value: 'a', label: 'A' }];

/** Component, the props it needs, the control in it. */
const fields: [string, Component, object, string][] = [
  ['GTInput', GTInput, {}, 'input'],
  ['GTInput with a prefix', GTInput, { prefix: '+45' }, 'input'],
  ['GTTextarea', GTTextarea, {}, 'textarea'],
  ['GTSelect', GTSelect, { options }, 'select'],
  ['GTPasswordInput', GTPasswordInput, {}, 'input'],
  ['GTAutocomplete', GTAutocomplete, {}, 'input'],
  ['GTAddressInput', GTAddressInput, {}, 'input'],
  ['GTCheckbox', GTCheckbox, {}, 'input'],
  ['GTToggle', GTToggle, {}, 'button'],
  ['GTFileUpload', GTFileUpload, {}, 'input'],
  ['GTTagInput', GTTagInput, {}, 'input'],
  ['GTDatePicker', GTDatePicker, {}, 'input'],
];

/** Without messages of their own; what differs is tested further down. */
const plain: typeof fields = [
  ['GTSearchField', GTSearchField, {}, 'input'],
  ['GTSlider', GTSlider, {}, '[role="slider"]'],
];

describe.each(fields)('attributes on %s', (_name, field, needed, control) => {
  it('go to the control, and those of the whole field to the frame', async () => {
    const onKeydown = vi.fn();
    const wrapper = mount(field, {
      props: { ...needed, id: 'f', label: 'Label', errorText: 'Wrong' },
      attrs: {
        class: 'mine',
        style: 'margin: 1px',
        'data-testid': 'field',
        onKeydown,
        form: 'elsewhere',
        title: 'Hint',
        'aria-keyshortcuts': 'Alt+F',
        'aria-describedby': 'other',
      },
    });
    const el = wrapper.find(control);
    const own = wrapper.find('[role="alert"]').attributes('id');
    expect(own).toBeTruthy();
    expect(el.attributes()).toMatchObject({
      id: 'f',
      form: 'elsewhere',
      title: 'Hint',
      'aria-keyshortcuts': 'Alt+F',
      'aria-describedby': `${own} other`,
    });
    expect(el.classes()).not.toContain('mine');
    expect(el.attributes('data-testid')).toBeUndefined();

    expect(wrapper.classes()).toContain('mine');
    expect(wrapper.attributes('style')).toContain('margin: 1px');
    expect(wrapper.attributes('data-testid')).toBe('field');
    for (const name of ['form', 'title', 'aria-describedby'])
      expect(wrapper.attributes(name)).toBeUndefined();

    await el.trigger('keydown', { key: 'a' });
    expect(onKeydown).toHaveBeenCalledTimes(1);
  });
});

describe.each(fields)('aria-invalid on %s', (_name, field, needed, control) => {
  const invalid = (props: object, attrs: object) =>
    mount(field, { props: { ...needed, ...props }, attrs })
      .find(control)
      .attributes('aria-invalid');

  it('is kept when the field has no error of its own', () => {
    expect(invalid({}, { 'aria-invalid': 'true' })).toBe('true');
    expect(invalid({}, { 'aria-invalid': 'grammar' })).toBe('grammar');
    expect(invalid({}, {})).not.toBe('true');
  });

  // GTFileUpload does not mark its input itself.
  it.skipIf(field === GTFileUpload)('gives way to its own error', () => {
    const own = { errorText: 'Wrong' };
    expect(invalid(own, { 'aria-invalid': 'false' })).toBe('true');
  });
});

describe.each([...fields, ...plain])('attributes on %s', (...row) => {
  const [, field, needed, control] = row;
  it('may come later, change and go', async () => {
    const attrs = reactive<Record<string, string | undefined>>({});
    const wrapper = mount(() => h(field, { ...needed, ...attrs }));
    const label = () => wrapper.find(control).attributes('aria-description');
    expect(label()).toBeUndefined();
    attrs['aria-description'] = 'One';
    await nextTick();
    expect(label()).toBe('One');
    attrs['aria-description'] = 'Two';
    await nextTick();
    expect(label()).toBe('Two');
    attrs['aria-description'] = undefined;
    await nextTick();
    expect(label()).toBeUndefined();
  });
});

describe('what a field sets itself', () => {
  it('keeps the parts that make it work', () => {
    const wrapper = mount(GTAutocomplete, {
      attrs: { role: 'textbox', 'aria-expanded': 'true' },
    });
    expect(wrapper.find('input').attributes()).toMatchObject({
      role: 'combobox',
      'aria-expanded': 'false',
    });
  });

  it('gives way where it is only a default', () => {
    const address = mount(GTAutocomplete, {
      attrs: { autocomplete: 'street-address' },
    });
    expect(address.find('input').attributes('autocomplete')).toBe(
      'street-address',
    );
    expect(mount(GTAutocomplete).find('input').attributes('autocomplete')).toBe(
      'off',
    );
    const password = mount(GTPasswordInput, { attrs: { spellcheck: 'true' } });
    expect(password.find('input').attributes('spellcheck')).toBe('true');
    const checkbox = mount(GTCheckbox, {
      props: { label: 'Terms', errorText: 'Accept them' },
      attrs: { 'aria-labelledby': 'heading' },
    });
    expect(checkbox.find('input').attributes('aria-labelledby')).toBe(
      'heading',
    );
  });
});

describe('GTSearchField', () => {
  it('keeps what is about the form on the form', () => {
    const wrapper = mount(GTSearchField, {
      attrs: {
        action: '/search',
        method: 'get',
        'aria-label': 'Bands',
        class: 'mine',
        name: 'q',
        maxlength: '40',
        autofocus: '',
        'aria-describedby': 'hint',
      },
    });
    expect(wrapper.attributes()).toMatchObject({
      role: 'search',
      action: '/search',
      method: 'get',
      'aria-label': 'Bands',
    });
    expect(wrapper.classes()).toContain('mine');
    const input = wrapper.find('input').attributes();
    expect(input).toMatchObject({
      name: 'q',
      maxlength: '40',
      autofocus: '',
      autocomplete: 'off',
      'aria-describedby': 'hint',
    });
    expect(input).not.toHaveProperty('aria-label');
    expect(input).not.toHaveProperty('action');
    expect(wrapper.attributes('name')).toBeUndefined();
  });

  it('stays a combobox, with the autocomplete it is given', () => {
    const wrapper = mount(GTSearchField, {
      props: { suggestions: [] },
      attrs: { 'aria-expanded': 'true', type: 'text', autocomplete: 'on' },
    });
    expect(wrapper.find('input').attributes()).toMatchObject({
      type: 'search',
      role: 'combobox',
      'aria-expanded': 'false',
      autocomplete: 'on',
    });
  });
});

describe('GTSlider', () => {
  const thumbs = (props: object, attrs: Record<string, unknown>) => {
    const wrapper = mount(GTSlider, { props, attrs });
    return {
      wrapper,
      thumbs: wrapper.findAll('[role="slider"]').map(t => t.attributes()),
    };
  };

  it('gives its thumb the attributes, and its frame the id', () => {
    const { wrapper, thumbs: all } = thumbs(
      { label: 'Volume', modelValue: 3 },
      {
        id: 'volume',
        class: 'mine',
        'aria-valuetext': '3 of 10',
        'aria-describedby': 'hint',
        role: 'button',
        'aria-valuenow': '9',
      },
    );
    expect(all).toHaveLength(1);
    expect(all[0]).toMatchObject({
      class: 'slider__thumb',
      role: 'slider',
      tabindex: '0',
      'aria-label': 'Volume',
      'aria-valuenow': '3',
      'aria-valuetext': '3 of 10',
      'aria-describedby': 'hint',
    });
    expect(all[0]).not.toHaveProperty('id');
    expect(wrapper.attributes('id')).toBe('volume');
    expect(wrapper.classes()).toEqual(['slider', 'mine']);
  });

  it('takes its name from aria-label', () => {
    const { thumbs: all } = thumbs({}, { 'aria-label': 'Volume' });
    expect(all[0]!['aria-label']).toBe('Volume');
  });

  it('keeps two thumbs apart', () => {
    const range = { range: true, modelValue: [2, 8] };
    const named = thumbs(range, {
      'aria-label': 'Price',
      'aria-describedby': 'hint',
    });
    expect(named.thumbs.map(t => t['aria-label'])).toEqual([
      'Price minimum',
      'Price maximum',
    ]);
    expect(named.thumbs.map(t => t['aria-describedby'])).toEqual([
      'hint',
      'hint',
    ]);
    expect(named.wrapper.attributes('role')).toBeUndefined();

    const group = thumbs(
      { ...range, label: 'Price' },
      { 'aria-labelledby': 'heading', 'aria-valuetext': 'cheap' },
    );
    expect(group.wrapper.attributes()).toMatchObject({
      role: 'group',
      'aria-labelledby': 'heading',
    });
    for (const thumb of group.thumbs) {
      expect(thumb).not.toHaveProperty('aria-labelledby');
      expect(thumb).not.toHaveProperty('aria-valuetext');
    }
  });

  it('sends its values with the form it names', () => {
    const { wrapper, thumbs: all } = thumbs(
      { range: true, modelValue: [2, 8], name: 'price' },
      { form: 'elsewhere' },
    );
    const inputs = wrapper.findAll('input').map(i => i.attributes('form'));
    expect(inputs).toEqual(['elsewhere', 'elsewhere']);
    expect(all[0]).not.toHaveProperty('form');
  });
});

describe('GTToggle', () => {
  const sent = (attrs: object) =>
    mount(GTToggle, { props: { name: 'sound', modelValue: true }, attrs })
      .find('input')
      .attributes();

  it('sends its value with the form it names', () => {
    expect(sent({ form: 'elsewhere', value: 'yes' })).toMatchObject({
      form: 'elsewhere',
      value: 'yes',
    });
    expect(sent({})).toMatchObject({ value: 'on' });
    expect(sent({})).not.toHaveProperty('form');
  });

  it('stays a switch, named by aria-label', () => {
    const wrapper = mount(GTToggle, {
      attrs: { role: 'checkbox', type: 'submit', 'aria-label': 'Sound' },
    });
    expect(wrapper.find('button').attributes()).toMatchObject({
      role: 'switch',
      type: 'button',
      'aria-label': 'Sound',
    });
  });
});

describe('GTFileUpload', () => {
  it('lets the camera open, and keeps the parts that make it work', () => {
    const wrapper = mount(GTFileUpload, {
      props: { accept: 'image/*' },
      attrs: { capture: 'environment', 'aria-label': 'Photo', type: 'text' },
    });
    expect(wrapper.find('input').attributes()).toMatchObject({
      type: 'file',
      accept: 'image/*',
      capture: 'environment',
      'aria-label': 'Photo',
    });
  });

  it('does not send an empty file under a name', () => {
    const wrapper = mount(GTFileUpload, { attrs: { name: 'photo' } });
    expect(wrapper.find('input').attributes()).not.toHaveProperty('name');
  });
});

describe('GTTagInput', () => {
  const bands = { modelValue: ['Blondie'], name: 'bands' };

  it('names its lists as its input', async () => {
    const wrapper = mount(GTTagInput, {
      props: {
        ...bands,
        suggestions: [{ value: 'Ramones', label: 'Ramones' }],
      },
      attrs: {
        'aria-label': 'Bands',
        role: 'textbox',
        'aria-expanded': 'true',
      },
    });
    const input = wrapper.find('input[type="text"]');
    expect(input.attributes()).toMatchObject({
      role: 'combobox',
      'aria-expanded': 'false',
      'aria-label': 'Bands',
    });
    await input.setValue('ram');
    for (const role of ['list', 'listbox'])
      expect(wrapper.find(`[role="${role}"]`).attributes('aria-label')).toBe(
        'Bands',
      );
  });

  it('sends its values with the form it names', () => {
    const wrapper = mount(GTTagInput, {
      props: bands,
      attrs: { form: 'elsewhere' },
    });
    const inputs = wrapper.findAll('input').map(i => i.attributes('form'));
    expect(inputs).toEqual(['elsewhere', 'elsewhere']);
  });

  it('gives way where it only has a default', () => {
    const typing = (attrs: object) =>
      mount(GTTagInput, { attrs }).find('input').attributes();
    const off = { autocomplete: 'off', autocapitalize: 'off' };
    expect(typing({})).toMatchObject({ ...off, spellcheck: 'false' });
    expect(
      typing({ autocapitalize: 'words', spellcheck: 'true' }),
    ).toMatchObject({ autocapitalize: 'words', spellcheck: 'true' });
  });
});

describe('GTDatePicker', () => {
  it('sends its date with the form it names', () => {
    const wrapper = mount(GTDatePicker, {
      props: { modelValue: '1978-09-23', name: 'date' },
      attrs: { form: 'elsewhere', 'aria-label': 'Released' },
    });
    const [shown, sent] = wrapper.findAll('input').map(i => i.attributes());
    expect(shown).toMatchObject({
      form: 'elsewhere',
      'aria-label': 'Released',
    });
    expect(shown).not.toHaveProperty('name');
    expect(sent).toMatchObject({ form: 'elsewhere', name: 'date' });
    expect(sent).not.toHaveProperty('aria-label');
  });
});
