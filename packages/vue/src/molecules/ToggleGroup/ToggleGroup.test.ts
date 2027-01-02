import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';
import GTToggleGroup from './ToggleGroup.vue';

const options = [
  { value: 'list', label: 'List', icon: 'list' },
  { value: 'files', label: 'Files', icon: 'files' },
  { value: 'plain', label: 'Plain' },
];

const setup = (props = {}) =>
  mount(GTToggleGroup, {
    props: { options, ariaLabel: 'View', ...props },
    global: { stubs: { GTIcon: true } },
    attachTo: document.body,
  });

describe('GTToggleGroup', () => {
  it('is a named group of radio buttons that belong together', () => {
    const w = setup({ modelValue: 'files' });
    expect(w.attributes()).toMatchObject({
      role: 'radiogroup',
      'aria-label': 'View',
    });
    const inputs = w.findAll<HTMLInputElement>('input');
    expect(inputs.map(i => i.element.type)).toEqual(Array(3).fill('radio'));
    expect(inputs.map(i => i.element.checked)).toEqual([false, true, false]);
    const names = new Set(inputs.map(i => i.element.name));
    expect(names.size).toBe(1);
    expect([...names][0]).not.toBe('');
  });

  it('does not share a choice with another group on the page', () => {
    const group = () => h(GTToggleGroup, { options: [options[2]!] });
    const inputs = mount({ render: () => [group(), group()] }).findAll('input');
    expect(inputs).toHaveLength(2);
    expect(inputs[0]!.attributes('name')).not.toBe(
      inputs[1]!.attributes('name'),
    );
  });

  it('sends the chosen value', async () => {
    const w = setup({ modelValue: 'list' });
    await w.findAll('input')[2]!.setValue(true);
    expect(w.emitted('update:modelValue')).toEqual([['plain']]);
  });

  it('sends a list with multiple, in the order of the options', async () => {
    const w = setup({ multiple: true, modelValue: ['plain'] });
    expect(w.attributes('role')).toBe('group');
    const inputs = w.findAll<HTMLInputElement>('input');
    expect(inputs[0]!.attributes()).toMatchObject({ type: 'checkbox' });
    expect(inputs[0]!.attributes('name')).toBeUndefined();
    await inputs[0]!.setValue(true);
    await w.setProps({ modelValue: ['list', 'plain'] });
    await inputs[2]!.setValue(false);
    expect(w.emitted('update:modelValue')).toEqual([
      [['list', 'plain']],
      [['list']],
    ]);
  });

  it('starts empty without a value', async () => {
    const w = setup({ multiple: true });
    await w.findAll('input')[1]!.setValue(true);
    expect(w.emitted('update:modelValue')).toEqual([[['files']]]);
  });

  it('hides labels that have an icon, and keeps them as names', () => {
    const w = setup({ iconOnly: true });
    const hidden = w
      .findAll('label')
      .map(l => l.find('.sr-only').exists() && l.text());
    expect(hidden).toEqual(['List', 'Files', false]);
  });

  it('disables one option, or all', async () => {
    const w = setup({
      options: [{ ...options[0], disabled: true }, options[1]],
    });
    const disabled = () =>
      w.findAll<HTMLInputElement>('input').map(i => i.element.disabled);
    expect(disabled()).toEqual([true, false]);
    await w.setProps({ disabled: true });
    expect(disabled()).toEqual([true, true]);
  });

  it('keeps the type of the model', () => {
    // Checked by vue-tsc: a narrow model stays narrow.
    type View = 'list' | 'files';
    const Typed = defineComponent(() => {
      const set = (value: View) => value;
      return () =>
        h(GTToggleGroup<View>, {
          options,
          ariaLabel: 'View',
          modelValue: 'list',
          'onUpdate:modelValue': set,
        });
    });
    expect(mount(Typed).findAll('input')).toHaveLength(3);
  });
});
