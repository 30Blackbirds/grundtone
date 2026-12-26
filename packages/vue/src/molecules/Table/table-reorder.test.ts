import { afterEach, describe, expect, it } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, ref } from 'vue';
import Table from './Table.vue';
import type { TableColumn, TableEditEvent } from './types';
import { bands } from '../../../../../fixtures/rockfaker';

const columns: TableColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'city', label: 'City', editable: true },
];
const start = bands
  .slice(0, 3)
  .map(({ name, city }, i) => ({ id: `band-${i}`, name, city }));
const [first, second, third] = start.map(row => row.name);

let wrapper: VueWrapper;
afterEach(() => wrapper?.unmount());

/** A table whose owner takes every new order and selection. */
function mountTable(props: Record<string, unknown> = {}) {
  const rows = ref<Record<string, unknown>[]>(start);
  const picked = ref((props.modelValue as number[]) ?? []);
  wrapper = mount(
    defineComponent(
      () => () =>
        h(Table, {
          columns,
          reorderable: true,
          ...props,
          rows: rows.value,
          modelValue: picked.value,
          'onUpdate:rows': (next: Record<string, unknown>[]) =>
            (rows.value = next),
          'onUpdate:modelValue': (next: number[]) => (picked.value = next),
        }),
    ),
    { attachTo: document.body },
  );
  return { table: wrapper.findComponent(Table), picked };
}

const names = () =>
  wrapper
    .findAll('tbody tr')
    .map(tr => tr.find('td:not(.table__order, .table__select)').text());
const buttons = (name: string) => wrapper.findAll(`.sortable-list__${name}`);

describe('GTTable reorderable', () => {
  it('adds nothing unless asked', () => {
    wrapper = mount(Table, { props: { columns, rows: start } });
    expect(wrapper.findAll('th')).toHaveLength(2);
    expect(wrapper.find('.table__order').exists()).toBe(false);
  });

  it('names the column, the buttons and the row they move', () => {
    mountTable({ orderLabel: 'Rækkefølge', moveUpLabel: 'Flyt op' });
    expect(wrapper.findAll('th').map(th => th.text())).toEqual([
      'Rækkefølge',
      'Name',
      'City',
    ]);
    const up = buttons('up')[1];
    expect(up.attributes('aria-label')).toBe('Flyt op');
    const text = wrapper.find(`[id="${up.attributes('aria-describedby')}"]`);
    expect(text.text()).toBe(second);
    expect(buttons('up')[0].attributes('disabled')).toBeDefined();
    expect(buttons('down')[2].attributes('disabled')).toBeDefined();
  });

  it('moves a row by button, tells the owner and reads it out', async () => {
    const { table } = mountTable();
    await buttons('down')[0].trigger('click');
    await flushPromises();
    expect(names()).toEqual([second, first, third]);
    expect(table.emitted('reorder')).toEqual([
      [
        {
          from: 0,
          to: 1,
          item: start[0],
          items: [start[1], start[0], start[2]],
        },
      ],
    ]);
    expect(wrapper.find('[role="status"]').text()).toBe(
      `${first}, moved to position 2 of 3`,
    );
    expect(document.activeElement).toBe(buttons('down')[1].element);
  });

  it('moves by Alt+Arrow on the grip, also without the buttons', async () => {
    mountTable({ hideMoves: true });
    expect(buttons('up')).toEqual([]);
    const grip = buttons('handle')[2];
    await grip.trigger('keydown', { key: 'ArrowUp', altKey: true });
    await flushPromises();
    expect(names()).toEqual([first, third, second]);
    expect(document.activeElement).toBe(buttons('handle')[1].element);
  });

  it('moves by dragging, and Escape puts the row back', async () => {
    mountTable();
    wrapper.findAll('tbody tr').forEach((tr, i) => {
      Object.defineProperty(tr.element, 'offsetTop', { value: i * 40 });
      Object.defineProperty(tr.element, 'offsetHeight', { value: 40 });
    });
    const grip = buttons('handle')[0];
    const send = async (type: string, clientY: number) => {
      grip.element.dispatchEvent(
        new PointerEvent(type, { bubbles: true, pointerId: 1, clientY }),
      );
      await flushPromises();
    };
    await send('pointerdown', 10);
    await send('pointermove', 110);
    expect(names()).toEqual([second, third, first]);
    await grip.trigger('keydown', { key: 'Escape' });
    expect(names()).toEqual([first, second, third]);

    await send('pointerdown', 10);
    await send('pointermove', 110);
    await send('pointerup', 110);
    expect(names()).toEqual([second, third, first]);
  });

  it('keeps the same rows selected', async () => {
    const { picked } = mountTable({ selectable: true, modelValue: [0, 2] });
    await buttons('down')[0].trigger('click');
    expect(picked.value).toEqual([1, 2]);
    const marked = wrapper
      .findAll('tbody tr')
      .map(tr => tr.classes('table__row--selected'));
    expect(marked).toEqual([false, true, true]);
  });

  it('keeps the order of the rows when a sort is asked for', () => {
    mountTable({ sortBy: 'name', sortDirection: 'desc' });
    expect(names()).toEqual([first, second, third]);
    expect(wrapper.find('.table__sort').exists()).toBe(false);
    expect(wrapper.find('[aria-sort]').exists()).toBe(false);
  });

  it('puts a late rejection on the row that was edited, where it is now', async () => {
    const edits: TableEditEvent[] = [];
    mountTable({ onEdit: (e: TableEditEvent) => edits.push(e) });
    const cell = () => wrapper.findAll('tbody tr')[0].findAll('td')[2];
    await cell().trigger('click');
    await cell().find('input').setValue('Malmö-Nord');
    await cell().find('input').trigger('keydown', { key: 'Enter' });
    await buttons('down')[0].trigger('click');
    edits[0].fail('No such city');
    await flushPromises();
    const row = wrapper.find('.table__edit-error').element.closest('tr')!;
    expect(row.textContent).toContain(first);
  });

  it('does not move while a rejected edit is open', async () => {
    mountTable({ onEdit: (e: TableEditEvent) => e.fail('No such city') });
    const cell = wrapper.findAll('tbody tr')[0].findAll('td')[2];
    await cell.trigger('click');
    await cell.find('input').setValue('Malmö-Nord');
    await buttons('down')[0].trigger('click');
    expect(names()).toEqual([first, second, third]);
    expect(wrapper.find('.table__edit-error').text()).toBe('No such city');
  });

  it('spans and fills the extra column when empty and loading', () => {
    wrapper = mount(Table, {
      props: { columns, rows: [], reorderable: true, emptyText: 'None' },
    });
    expect(wrapper.find('.table__empty').attributes('colspan')).toBe('3');
    wrapper.unmount();
    wrapper = mount(Table, {
      props: { columns, rows: [], reorderable: true, loading: true },
    });
    expect(wrapper.find('tbody tr').findAll('td')).toHaveLength(3);
  });

  it('moves with the arrow key alone when asked', async () => {
    mountTable({ arrowKeys: true });
    await buttons('handle')[0]!.trigger('keydown', { key: 'ArrowDown' });
    expect(names()).toEqual([second, first, third]);
  });

  it('moves a row from outside, and only when reorderable', async () => {
    const { table, picked } = mountTable({ modelValue: [0] });
    const { move } = table.vm as unknown as {
      move(from: number, to: number): void;
    };
    move(0, 2);
    await flushPromises();
    expect(names()).toEqual([second, third, first]);
    expect(picked.value).toEqual([2]);
    expect(wrapper.find('[role="status"]').text()).toBe(
      `${first}, moved to position 3 of 3`,
    );

    wrapper.unmount();
    const plain = mountTable({ reorderable: false }).table;
    (plain.vm as unknown as { move: typeof move }).move(0, 1);
    await flushPromises();
    expect(names()).toEqual([first, second, third]);
  });
});
