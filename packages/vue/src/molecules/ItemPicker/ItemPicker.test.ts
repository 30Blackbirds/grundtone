import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { h, nextTick, ref } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bands, venues } from '../../../../../fixtures/rockfaker';
import GTItemPicker from './ItemPicker.vue';
import type { ItemPickerActionsSlotProps, ItemPickerItem } from './types';

// A picker that is left behind closes its list after the page is gone.
enableAutoUnmount(afterEach);

const items = [
  ...bands.map(({ name, genre }) => ({ label: name, description: genre })),
  ...venues.map(({ name, city }) => ({ label: name, description: city })),
].map((item, i) => ({ ...item, value: `b${i}` }));
const [first, second, third] = items as [
  ItemPickerItem,
  ItemPickerItem,
  ItemPickerItem,
];

/** The picker with a parent that keeps the value and searches in `items`. */
function setup(
  chosen: ItemPickerItem[] = [],
  props: Record<string, unknown> = {},
  slots: Record<string, unknown> = {},
) {
  const value = ref(chosen);
  const found = ref<ItemPickerItem[]>([]);
  const search = vi.fn((query: string) => {
    found.value = items.filter(({ label }) =>
      label.toLowerCase().includes(query.toLowerCase()),
    );
  });
  const escaped = vi.fn();
  const wrapper = mount(
    {
      render: () =>
        h('div', { onKeydown: escaped }, [
          h(
            GTItemPicker as never,
            {
              label: 'Line-up',
              suggestions: found.value,
              ...props,
              modelValue: value.value,
              'onUpdate:modelValue': (v: ItemPickerItem[]) => (value.value = v),
              onSearch: search,
            },
            slots,
          ),
        ]),
    },
    { attachTo: document.body },
  );
  const part = (name: string, index = 0) =>
    wrapper.findAll(`[data-part="${name}"]`)[index]!;
  return {
    wrapper,
    value,
    search,
    escaped,
    part,
    click: async (name: string, index = 0) => {
      await part(name, index).trigger('click');
      await nextTick();
      await nextTick();
    },
    key: async (name: string) => {
      await wrapper.find('[role="combobox"]').trigger('keydown', { key: name });
      await nextTick();
      await nextTick();
    },
    options: () => wrapper.findAll('[role="option"]').map(o => o.text()),
    focused: () => document.activeElement as HTMLElement,
    said: () => wrapper.findAll('[role="status"]').at(-1)!.text(),
  };
}

const values = (list: ItemPickerItem[]) => list.map(item => item.value);

describe('GTItemPicker', () => {
  it('opens a search that has results before anything is typed', async () => {
    const p = setup();
    expect(p.part('choose').text()).toBe('Choose');
    await p.click('choose');
    expect(p.search).toHaveBeenCalledWith('');
    expect(p.focused().getAttribute('role')).toBe('combobox');
    expect(p.focused().getAttribute('aria-label')).toBe('Search');
    expect(p.options()).toHaveLength(items.length);
  });

  it('chooses the first one with Enter, then shows it with its buttons', async () => {
    const p = setup();
    await p.click('choose');
    await p.key('Enter');
    expect(p.value.value).toEqual([items[0]]);
    expect(p.wrapper.find('[role="combobox"]').exists()).toBe(false);
    expect(p.focused().getAttribute('aria-label')).toBe(
      `Change ${first.label}`,
    );
    expect(p.wrapper.text()).toContain(first.description);
    expect(p.said()).toBe(`${first.label} chosen`);
    expect(p.part('choose')).toBeUndefined();
  });

  it('chooses what is clicked', async () => {
    const p = setup();
    await p.click('choose');
    await p.wrapper.findAll('[role="option"]')[2]!.trigger('mousedown');
    expect(values(p.value.value)).toEqual(['b2']);
  });

  it('searches as one types', async () => {
    const p = setup();
    await p.click('choose');
    await p.wrapper.find('[role="combobox"]').setValue(second.label);
    expect(p.search).toHaveBeenLastCalledWith(second.label);
    await p.key('Enter');
    expect(values(p.value.value)).toEqual(['b1']);
  });

  it('replaces the chosen one, and leaves it out of the results', async () => {
    const p = setup([first]);
    await p.click('change');
    expect(p.wrapper.find('[data-part="change"]').exists()).toBe(false);
    expect(p.options().join()).not.toContain(first.label);
    await p.key('Enter');
    expect(values(p.value.value)).toEqual(['b1']);
  });

  it('puts everything back on Escape, and keeps the key from a modal', async () => {
    const p = setup([first]);
    await p.click('change');
    p.escaped.mockClear();
    await p.key('Escape');
    expect(p.escaped).not.toHaveBeenCalled();
    expect(p.value.value).toEqual([first]);
    expect(p.focused().getAttribute('aria-label')).toBe(
      `Change ${first.label}`,
    );
  });

  it('leaves Escape and Enter to an input method', async () => {
    const p = setup();
    await p.click('choose');
    const input = p.wrapper.find('[role="combobox"]');
    await input.trigger('keydown', { key: 'Enter', isComposing: true });
    await input.trigger('keydown', { key: 'Escape', isComposing: true });
    expect(p.value.value).toEqual([]);
    expect(p.wrapper.find('[role="combobox"]').exists()).toBe(true);
  });

  it('cancels with its button', async () => {
    const p = setup();
    await p.click('choose');
    await p.wrapper.find('.gt-item-picker__foot button').trigger('click');
    await nextTick();
    expect(p.focused()).toBe(p.part('choose').element);
  });

  it('removes the chosen one', async () => {
    const p = setup([first]);
    await p.click('remove');
    expect(p.value.value).toEqual([]);
    expect(p.focused()).toBe(p.part('choose').element);
    expect(p.said()).toBe(`${first.label} removed`);
  });

  describe('with several', () => {
    it('adds at the end until there is no more room', async () => {
      const p = setup([first], { multiple: true, max: 3 });
      expect(p.part('choose').text()).toBe('Add');
      await p.click('choose');
      await p.key('Enter');
      expect(values(p.value.value)).toEqual(['b0', 'b1']);
      expect(p.focused()).toBe(p.part('choose').element);
      await p.click('choose');
      await p.key('Enter');
      expect(values(p.value.value)).toEqual(['b0', 'b1', 'b2']);
      expect(p.part('choose')).toBeUndefined();
      expect(p.focused().getAttribute('aria-label')).toBe(
        `Change ${third.label}`,
      );
    });

    it('replaces one in its place and marks it meanwhile', async () => {
      const p = setup([first, second, third], { multiple: true });
      await p.click('change', 1);
      expect(p.wrapper.find('[aria-current="true"]').text()).toContain(
        second.label,
      );
      await p.key('Enter');
      expect(values(p.value.value)).toEqual(['b0', 'b3', 'b2']);
    });

    it('keeps to the item being replaced when another is removed', async () => {
      const p = setup([first, second, third], { multiple: true });
      await p.click('change', 2);
      await p.click('remove', 0);
      await p.key('Enter');
      expect(values(p.value.value)).toEqual(['b1', 'b0']);
    });

    it('closes the search when the item being replaced is removed', async () => {
      const p = setup([first, second], { multiple: true });
      await p.click('change', 0);
      await p.click('remove', 0);
      expect(p.wrapper.find('[role="combobox"]').exists()).toBe(false);
      expect(p.focused().getAttribute('aria-label')).toBe(
        `Remove ${second.label}`,
      );
    });

    it('moves an item and says where it is', async () => {
      const p = setup([first, second], { multiple: true });
      await p.wrapper
        .findAll('button')
        .find(b => b.classes().includes('gt-sortable-list__down'))!
        .trigger('click');
      expect(values(p.value.value)).toEqual(['b1', 'b0']);
      await nextTick();
      expect(p.wrapper.text()).toContain(
        `${first.label}, moved to position 2 of 2`,
      );
    });
  });

  it('shows what is wrong with a chosen item, tied to its Change button', () => {
    const p = setup([{ ...first, errorText: 'It is deleted' }]);
    const id = p.part('change').attributes('aria-describedby');
    expect(p.wrapper.find(`[id="${id}"]`).text()).toBe('It is deleted');
    expect(p.wrapper.find('.gt-item-picker__row--error').exists()).toBe(true);
  });

  it('has no buttons when it is read-only', () => {
    const p = setup([first, second], { multiple: true, readonly: true });
    expect(p.wrapper.findAll('button')).toHaveLength(0);
    expect(setup([], { readonly: true }).wrapper.text()).toContain(
      'Nothing chosen',
    );
  });

  it('closes and turns its buttons off when it is disabled', async () => {
    const p = setup([first], { disabled: true, name: 'band' });
    for (const button of p.wrapper.findAll('button'))
      expect(button.attributes('disabled')).toBeDefined();
    expect(
      p.wrapper.find('input[type="hidden"]').attributes('disabled'),
    ).toBeDefined();
  });

  it('sends the value of each item with a form', () => {
    const { wrapper } = setup([first, second], {
      multiple: true,
      name: 'band',
      form: 'other',
    });
    const sent = wrapper.findAll('input[type="hidden"]');
    expect(sent.map(i => i.attributes('value'))).toEqual(['b0', 'b1']);
    expect(sent[0]!.attributes()).toMatchObject({
      name: 'band',
      form: 'other',
    });
  });

  it('is a group with the name and the texts of the field', () => {
    const { wrapper, part } = setup([], {
      required: true,
      helpText: 'One band',
      'aria-describedby': 'outside',
      class: 'mine',
    });
    const group = wrapper.find('[role="group"]');
    const name = wrapper.find(`[id="${group.attributes('aria-labelledby')}"]`);
    expect(name.text()).toBe('Line-up, required');
    const [own, outside] = group.attributes('aria-describedby')!.split(' ');
    expect(wrapper.find(`[id="${own}"]`).text()).toBe('One band');
    expect(outside).toBe('outside');
    expect(group.classes()).toContain('mine');
    expect(part('choose').attributes('aria-labelledby')).toBe(
      `${group.attributes('aria-labelledby')} ${part('choose').attributes('id')}`,
    );
  });

  it('has slots for the item, the suggestion and the note', async () => {
    const p = setup(
      [first],
      { multiple: true },
      {
        item: ({ item }: { item: ItemPickerItem }) => `chosen ${item.value}`,
        suggestion: ({ suggestion }: { suggestion: ItemPickerItem }) =>
          `found ${suggestion.value}`,
        note: ({ count }: { count: number }) => `${count} left`,
      },
    );
    expect(p.wrapper.find('.gt-item-picker__text').text()).toBe('chosen b0');
    await p.click('choose');
    expect(p.options()[0]).toBe('found b1');
    expect(p.wrapper.find('.gt-item-picker__found').text()).toBe('5 left');
  });

  it('takes another panel, which chooses and cancels', async () => {
    const p = setup(
      [first],
      {},
      {
        panel: ({
          choose,
          item,
        }: {
          choose: (item: ItemPickerItem) => void;
          item?: ItemPickerItem;
        }) =>
          h('div', [
            h('input', { id: 'own' }),
            h('button', { onClick: () => choose(third) }, item?.label),
          ]),
      },
    );
    await p.click('change');
    expect(p.focused().id).toBe('own');
    const own = p.wrapper.find('.gt-item-picker__panel button');
    expect(own.text()).toBe(first.label);
    await own.trigger('click');
    expect(values(p.value.value)).toEqual(['b2']);
  });

  it('says that the search failed, and tries again', async () => {
    const p = setup([], { failed: true });
    await p.click('choose');
    expect(p.wrapper.find('[role="alert"]').text()).toBe('The search failed');
    expect(p.options()).toEqual([]);

    p.search.mockClear();
    const again = p.wrapper
      .findAll('button')
      .find(button => button.text() === 'Try again')!;
    await again.trigger('click');
    expect(p.search).toHaveBeenCalledOnce();
  });

  it('gives another menu the same actions', async () => {
    const p = setup(
      [first, second],
      { multiple: true },
      {
        actions: (slot: ItemPickerActionsSlotProps) => [
          h('button', { class: 'up', onClick: slot.moveUp }, 'Up'),
          h('button', { class: 'gone', onClick: slot.remove }, 'Remove'),
          h('i', { class: 'can' }, `${!!slot.moveUp} ${!!slot.moveDown}`),
        ],
      },
    );
    expect(p.wrapper.findAll('.can').map(can => can.text())).toEqual([
      'false true',
      'true false',
    ]);
    expect(p.wrapper.find('[data-part="remove"]').exists()).toBe(false);

    await p.wrapper.findAll('.up')[1]!.trigger('click');
    expect(values(p.value.value)).toEqual([second.value, first.value]);
    expect(p.said()).toContain(second.label);

    await p.wrapper.findAll('.gone')[0]!.trigger('click');
    expect(values(p.value.value)).toEqual([first.value]);
  });

  it('shows something else than a cross', () => {
    const p = setup([first], {}, { remove: () => h('i', { class: 'bin' }) });
    expect(p.part('remove').find('.bin').exists()).toBe(true);
    expect(p.part('remove').attributes('aria-label')).toContain(first.label);
  });

  describe('with find', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    const open = async (find: unknown, props = {}) => {
      const p = setup([], { find, suggestions: undefined, ...props });
      await p.click('choose');
      await vi.advanceTimersByTimeAsync(0);
      const type = (text: string) =>
        p.wrapper.find('[role="combobox"]').setValue(text);
      return { ...p, type };
    };

    it('asks at once when opened, and then when the typing pauses', async () => {
      const find = vi.fn(async () => [first]);
      const p = await open(find);
      expect(find.mock.calls).toEqual([['']]);
      expect(p.options()).toHaveLength(1);

      await p.type('a');
      await p.type('ab');
      expect(find).toHaveBeenCalledTimes(1);
      await vi.advanceTimersByTimeAsync(200);
      expect(find.mock.calls.slice(1)).toEqual([['ab']]);
    });

    it('drops the late answer to an older question', async () => {
      const answers: Record<string, (found: ItemPickerItem[]) => void> = {};
      const find = (query: string) =>
        query
          ? new Promise<ItemPickerItem[]>(done => (answers[query] = done))
          : Promise.resolve([]);
      const p = await open(find);
      await p.type('old');
      await vi.advanceTimersByTimeAsync(200);
      await p.type('new');
      await vi.advanceTimersByTimeAsync(200);
      answers.new!([second]);
      await vi.advanceTimersByTimeAsync(0);
      answers.old!([first]);
      await vi.advanceTimersByTimeAsync(0);
      expect(p.options().join()).toContain(second.label);
      expect(p.options().join()).not.toContain(first.label);
    });

    it('says when there are more', async () => {
      const p = await open(async () => ({ items: [first, second], total: 80 }));
      expect(p.wrapper.text()).toContain(
        'The first 2 of 80. Write more to find others.',
      );
    });

    it('leaves those that are chosen out of both numbers', async () => {
      const p = setup([first], {
        compact: true,
        multiple: true,
        find: async () => ({ items: [first, second, third], total: 80 }),
      });
      await p.wrapper.find('[role="combobox"]').trigger('focus');
      await flushPromises();
      expect(p.options()).toHaveLength(2);
      expect(p.wrapper.text()).toContain('The first 2 of 79.');
    });

    it('recovers from an error', async () => {
      const find = vi
        .fn()
        .mockRejectedValueOnce(new Error('offline'))
        .mockResolvedValue([first]);
      const p = await open(find);
      expect(p.wrapper.find('[role="alert"]').text()).toBe('The search failed');
      await p.wrapper
        .findAll('button')
        .find(button => button.text() === 'Try again')!
        .trigger('click');
      await vi.advanceTimersByTimeAsync(0);
      expect(p.wrapper.find('[role="alert"]').exists()).toBe(false);
      expect(p.options()).toHaveLength(1);
    });
  });

  describe('compact', () => {
    const box = (p: ReturnType<typeof setup>) =>
      p.wrapper.find<HTMLInputElement>('[role="combobox"]');
    const openBox = async (p: ReturnType<typeof setup>) => {
      box(p).element.focus();
      await nextTick();
      await nextTick();
    };

    it('has its search box from the start, named by the label', () => {
      const p = setup([], { compact: true });
      expect(p.part('choose')).toBeUndefined();
      expect(p.wrapper.find('label').attributes('for')).toBe(box(p).element.id);
      expect(p.search).not.toHaveBeenCalled();
    });

    it('keeps the one chosen in the box, and empties it with the cross', async () => {
      const p = setup([], { compact: true });
      await openBox(p);
      await p.key('Enter');
      expect(p.value.value).toHaveLength(1);
      expect(box(p).element.value).toBe(p.value.value[0]!.label);

      await p.wrapper
        .find(`[aria-label="Remove ${p.value.value[0]!.label}"]`)
        .trigger('click');
      await nextTick();
      expect(p.value.value).toEqual([]);
      expect(box(p).element.value).toBe('');
    });

    it('puts the chosen one back when the typing led to nothing', async () => {
      const p = setup([first], { compact: true });
      await openBox(p);
      await box(p).setValue('zzz');
      expect(box(p).element.value).toBe('zzz');
      await p.key('Escape');
      expect(box(p).element.value).toBe(first.label);
      expect(values(p.value.value)).toEqual([first.value]);
      expect(p.escaped).not.toHaveBeenCalled();
    });

    it('names the cross after what it empties', async () => {
      const p = setup([], { compact: true, clearLabel: 'Empty the search' });
      await openBox(p);
      await box(p).setValue('zzz');
      expect(p.wrapper.find('[aria-label="Empty the search"]').exists()).toBe(
        true,
      );
    });

    it('is required for screen readers also with one chosen', () => {
      const p = setup([first], {
        compact: true,
        multiple: true,
        required: true,
      });
      expect(box(p).attributes('aria-required')).toBe('true');
      // The browser would ask for more text in the box.
      expect(box(p).attributes('required')).toBeUndefined();
    });

    it('opens with everything again after Escape', async () => {
      const p = setup([], { compact: true });
      await openBox(p);
      await box(p).setValue(first.label);
      expect(p.options()).toHaveLength(1);
      await p.key('Escape');
      await box(p).trigger('click');
      expect(p.options()).toHaveLength(items.length);
    });

    it('shows several as tags, until there is no more room', async () => {
      const p = setup([first], { compact: true, multiple: true, max: 2 });
      await openBox(p);
      await p.key('Enter');
      expect(p.value.value).toHaveLength(2);
      expect(box(p).exists()).toBe(false);

      await p.wrapper
        .find(`[aria-label="Remove ${first.label}"]`)
        .trigger('click');
      await nextTick();
      await nextTick();
      expect(p.value.value).toHaveLength(1);
      expect(box(p).exists()).toBe(true);
      expect(p.focused().getAttribute('aria-label')).toBe(
        `Remove ${p.value.value[0]!.label}`,
      );
      expect(p.wrapper.find('[role="listbox"]').exists()).toBe(false);
    });

    it('marks what was typed', async () => {
      const p = setup([], { compact: true, markMatch: true });
      await openBox(p);
      expect(p.wrapper.find('mark').exists()).toBe(false);
      const typed = first.label.slice(0, 3);
      await box(p).setValue(typed.toUpperCase());
      await nextTick();
      expect(p.wrapper.find('mark').text()).toBe(typed);
    });

    it('ties what is wrong with the chosen one to the box', () => {
      const p = setup([{ ...first, errorText: 'It is gone.' }], {
        compact: true,
      });
      expect(box(p).attributes('aria-invalid')).toBe('true');
      const ids = box(p).attributes('aria-describedby')!.split(' ');
      expect(
        ids.map(id => document.getElementById(id)?.textContent).join(' '),
      ).toContain('It is gone.');
    });

    it('sends the values with a form, and is plain rows when read-only', async () => {
      const p = setup([first], { compact: true, name: 'band' });
      expect(
        p.wrapper.find<HTMLInputElement>('input[name="band"]').element.value,
      ).toBe(first.value);
      const readonly = setup([first], { compact: true, readonly: true });
      expect(box(readonly).exists()).toBe(false);
      expect(readonly.wrapper.text()).toContain(first.label);
    });
  });
});
