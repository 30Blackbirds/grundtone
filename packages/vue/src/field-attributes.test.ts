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
  GTInput,
  GTPasswordInput,
  GTSelect,
  GTTextarea,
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
