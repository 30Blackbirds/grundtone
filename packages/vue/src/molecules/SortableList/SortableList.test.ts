import { afterEach, describe, expect, it } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { renderToString } from '@vue/server-renderer';
import { createSSRApp, h, nextTick } from 'vue';
import SortableList from './SortableList.vue';
import type { SortableReorderDetail } from './types';
import { bands, venues } from '../../../../../fixtures/rockfaker';

interface Row extends Record<string, unknown> {
  id: string;
  label: string;
}

const rows: Row[] = [...bands, ...venues]
  .slice(0, 4)
  .map((entry, i) => ({ id: `row-${i}`, label: entry.name }));
const labels = (list: Row[]) => list.map(row => row.label);

let wrapper: VueWrapper;
afterEach(() => {
  wrapper?.unmount();
  document.body.innerHTML = '';
});

function mountList(props: Record<string, unknown> = {}, slots = {}) {
  wrapper = mount(SortableList, {
    props: { items: rows, ariaLabel: 'Navigation', ...props },
    slots,
    attachTo: document.body,
    global: { stubs: { 'transition-group': false } },
  });
  return wrapper;
}

const items = () => wrapper.findAll('li');
const shownLabels = () => items().map(li => li.find('[hidden]').text().trim());
const handles = () => wrapper.findAll('.gt-sortable-list__handle');
const ups = () => wrapper.findAll('.gt-sortable-list__up');
const downs = () => wrapper.findAll('.gt-sortable-list__down');
const live = () => wrapper.find('[aria-live="polite"]').text();
const lastUpdate = () =>
  wrapper.emitted<[Row[]]>('update:modelValue')!.at(-1)![0];
const lastReorder = () =>
  wrapper.emitted<[SortableReorderDetail<Row>]>('reorder')!.at(-1)![0];

/** Gives each row a 40 px box at its place, as layout would. */
function layOut() {
  items().forEach((li, i) => {
    Object.defineProperty(li.element, 'offsetTop', {
      configurable: true,
      value: i * 40,
    });
    Object.defineProperty(li.element, 'offsetHeight', {
      configurable: true,
      value: 40,
    });
  });
}

function pointer(type: string, clientY: number, init: PointerEventInit = {}) {
  return new PointerEvent(type, {
    bubbles: true,
    pointerId: 1,
    button: 0,
    clientY,
    ...init,
  });
}

describe('GTSortableList', () => {
  it('marks the selected row and tells the slots', async () => {
    mountList(
      { selected: 'row-1' },
      {
        item: '<template #item="{ selected }"><i>{{ selected }}</i></template>',
      },
    );
    const marked = () =>
      items().map(li => [
        li.classes('gt-sortable-list__item--selected'),
        li.attributes('aria-current'),
        li.find('i').text(),
      ]);
    const off = [false, undefined, 'false'];
    const on = [true, 'true', 'true'];
    expect(marked()).toEqual([off, on, off, off]);
    await downs()[1].trigger('click');
    expect(marked()).toEqual([off, off, on, off]);
    await wrapper.setProps({ selected: undefined });
    expect(marked()).toEqual([off, off, off, off]);
  });

  it('can leave out the move buttons and still moves by keyboard', async () => {
    mountList({ hideMoves: true });
    expect([...ups(), ...downs()]).toEqual([]);
    const grip = handles()[0];
    expect(grip.attributes('aria-keyshortcuts')).toBe(
      'Alt+ArrowUp Alt+ArrowDown',
    );
    await grip.trigger('keydown', { key: 'ArrowDown', altKey: true });
    await flushPromises();
    expect(lastReorder()).toMatchObject({ from: 0, to: 1 });
    expect(document.activeElement).toBe(handles()[1].element);
    expect(live()).toContain('position 2');
  });

  it('renders a named list of items with grip, move buttons and text', () => {
    mountList();
    const list = wrapper.find('ul');
    expect(list.attributes('role')).toBe('list');
    expect(list.attributes('aria-label')).toBe('Navigation');
    expect(items()).toHaveLength(rows.length);
    expect(shownLabels()).toEqual(labels(rows));
    expect(items()[0]!.find('.gt-sortable-list__content').text()).toBe(
      rows[0]!.label,
    );
    const handle = handles()[0]!;
    expect(handle.element.tagName).toBe('BUTTON');
    expect(handle.attributes('aria-label')).toBe('Drag to reorder');
    const described = handle.attributes('aria-describedby')!;
    expect(document.getElementById(described)!.textContent).toBe(
      rows[0]!.label,
    );
    expect(handle.find('svg').exists()).toBe(true);
    expect(ups()[0]!.attributes('aria-label')).toBe('Move up');
    expect(downs()[0]!.attributes('aria-label')).toBe('Move down');
  });

  it('renders the item and actions slots with item and index', () => {
    mountList(
      {},
      {
        item: ({ item, index }: { item: Row; index: number }) =>
          h('a', { href: `#${item.id}` }, `${index}: ${item.label}`),
        actions: ({ item }: { item: Row }) =>
          h('button', { class: 'more' }, `More for ${item.label}`),
      },
    );
    expect(items()[1]!.find('a').text()).toBe(`1: ${rows[1]!.label}`);
    expect(items()[1]!.find('.gt-sortable-list__actions .more').text()).toBe(
      `More for ${rows[1]!.label}`,
    );
  });

  it('disables the impossible moves on the first and last rows', () => {
    mountList();
    expect(ups()[0]!.attributes('disabled')).toBeDefined();
    expect(downs()[0]!.attributes('disabled')).toBeUndefined();
    expect(ups().at(-1)!.attributes('disabled')).toBeUndefined();
    expect(downs().at(-1)!.attributes('disabled')).toBeDefined();
  });

  it('Move down moves the row, emits and keeps focus on the moved row', async () => {
    mountList();
    await downs()[0]!.trigger('click');
    await flushPromises();
    const expected = [rows[1], rows[0], rows[2], rows[3]] as Row[];
    expect(shownLabels()).toEqual(labels(expected));
    expect(lastUpdate()).toEqual(expected);
    expect(lastReorder()).toEqual({
      from: 0,
      to: 1,
      item: rows[0],
      items: expected,
    });
    expect(document.activeElement).toBe(downs()[1]!.element);
  });

  it('Move up onto the first row sends focus to the grip', async () => {
    mountList();
    await ups()[1]!.trigger('click');
    await flushPromises();
    expect(shownLabels()[0]).toBe(rows[1]!.label);
    expect(lastReorder()).toMatchObject({ from: 1, to: 0 });
    // The up button of the first row is disabled, so the grip takes focus.
    expect(document.activeElement).toBe(handles()[0]!.element);
  });

  it('Alt+Arrow keys on the grip move the row and focus follows', async () => {
    mountList();
    await handles()[2]!.trigger('keydown', { key: 'ArrowUp', altKey: true });
    await flushPromises();
    expect(shownLabels()[1]).toBe(rows[2]!.label);
    expect(document.activeElement).toBe(handles()[1]!.element);

    await handles()[1]!.trigger('keydown', {
      key: 'ArrowDown',
      altKey: true,
    });
    await handles()[2]!.trigger('keydown', {
      key: 'ArrowDown',
      altKey: true,
    });
    await flushPromises();
    expect(shownLabels()[3]).toBe(rows[2]!.label);
    expect(document.activeElement).toBe(handles()[3]!.element);
  });

  it('does nothing at the edges or for arrows without Alt', async () => {
    mountList();
    await handles()[0]!.trigger('keydown', { key: 'ArrowUp', altKey: true });
    await handles()
      .at(-1)!
      .trigger('keydown', { key: 'ArrowDown', altKey: true });
    await handles()[1]!.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('reorder')).toBeUndefined();
    expect(shownLabels()).toEqual(labels(rows));
  });

  it('announces the new position in a polite live region', async () => {
    mountList();
    expect(live()).toBe('');
    await downs()[0]!.trigger('click');
    await flushPromises();
    expect(live()).toBe(
      `${rows[0]!.label}, moved to position 2 of ${rows.length}`,
    );
    expect(wrapper.find('[aria-live="polite"]').attributes('aria-atomic')).toBe(
      'true',
    );
  });

  it('takes every visible and spoken text from props', async () => {
    mountList({
      moveUpLabel: 'Flyt op',
      moveDownLabel: 'Flyt ned',
      handleLabel: 'Træk for at flytte',
      itemText: (row: Row) => row.label.toUpperCase(),
      announce: ({ text, position, total }: Record<string, unknown>) =>
        `${text} er nu nummer ${position} af ${total}`,
    });
    expect(ups()[1]!.attributes('aria-label')).toBe('Flyt op');
    expect(downs()[1]!.attributes('aria-label')).toBe('Flyt ned');
    expect(handles()[1]!.attributes('aria-label')).toBe('Træk for at flytte');
    expect(shownLabels()[0]).toBe(rows[0]!.label.toUpperCase());
    await downs()[0]!.trigger('click');
    await flushPromises();
    expect(live()).toBe(
      `${rows[0]!.label.toUpperCase()} er nu nummer 2 af ${rows.length}`,
    );
  });

  it('uses a custom itemKey', () => {
    const byCode = rows.map(({ id, label }) => ({ code: id, label }));
    mountList({ items: byCode, itemKey: 'code' });
    expect(shownLabels()).toEqual(labels(rows));
  });

  it('disabled: no move, every control disabled', async () => {
    mountList({ disabled: true });
    for (const button of [...handles(), ...ups(), ...downs()])
      expect(button.attributes('disabled')).toBeDefined();
    await handles()[1]!.trigger('keydown', { key: 'ArrowUp', altKey: true });
    handles()[1]!.element.dispatchEvent(pointer('pointerdown', 50));
    expect(wrapper.emitted('reorder')).toBeUndefined();
    expect(wrapper.classes()).toContain('gt-sortable-list--disabled');
  });

  it('follows v-model and takes a new order from the parent', async () => {
    mountList({ items: undefined, modelValue: rows });
    await downs()[2]!.trigger('click');
    expect(labels(lastUpdate())).toEqual(
      labels([rows[0], rows[1], rows[3], rows[2]] as Row[]),
    );
    await wrapper.setProps({ modelValue: [...rows].reverse() });
    expect(shownLabels()).toEqual(labels([...rows].reverse()));
  });

  describe('pointer drag by the grip', () => {
    it('shows the new place while dragging and commits on release', async () => {
      mountList();
      layOut();
      const grip = handles()[0]!.element;
      grip.dispatchEvent(pointer('pointerdown', 20));
      await nextTick();
      expect(wrapper.classes()).toContain('gt-sortable-list--dragging');
      expect(items()[0]!.classes()).toContain(
        'gt-sortable-list__item--dragging',
      );

      // Below the middle of the third row: the dragged row goes after it.
      grip.dispatchEvent(pointer('pointermove', 105));
      await nextTick();
      expect(shownLabels()).toEqual(
        labels([rows[1], rows[2], rows[0], rows[3]] as Row[]),
      );
      expect(wrapper.emitted('reorder')).toBeUndefined();

      grip.dispatchEvent(pointer('pointerup', 105));
      await flushPromises();
      expect(lastReorder()).toMatchObject({ from: 0, to: 2, item: rows[0] });
      expect(shownLabels()[2]).toBe(rows[0]!.label);
      expect(wrapper.classes()).not.toContain('gt-sortable-list--dragging');
      expect(live()).toContain('moved to position 3');
    });

    it('Escape cancels the drag and keeps the order', async () => {
      mountList();
      layOut();
      const grip = handles()[3]!;
      grip.element.dispatchEvent(pointer('pointerdown', 140));
      grip.element.dispatchEvent(pointer('pointermove', 5));
      await nextTick();
      expect(shownLabels()[0]).toBe(rows[3]!.label);
      await handles()[0]!.trigger('keydown', { key: 'Escape' });
      expect(shownLabels()).toEqual(labels(rows));
      grip.element.dispatchEvent(pointer('pointerup', 5));
      await flushPromises();
      expect(wrapper.emitted('reorder')).toBeUndefined();
    });

    it('ignores other buttons, other pointers and a release in place', async () => {
      mountList();
      layOut();
      const grip = handles()[1]!.element;
      grip.dispatchEvent(pointer('pointerdown', 60, { button: 2 }));
      await nextTick();
      expect(wrapper.classes()).not.toContain('gt-sortable-list--dragging');

      grip.dispatchEvent(pointer('pointerdown', 60));
      grip.dispatchEvent(pointer('pointermove', 150, { pointerId: 2 }));
      grip.dispatchEvent(pointer('pointerup', 60));
      await flushPromises();
      expect(wrapper.emitted('reorder')).toBeUndefined();
    });

    it('pointercancel throws the preview away', async () => {
      mountList();
      layOut();
      const grip = handles()[0]!.element;
      grip.dispatchEvent(pointer('pointerdown', 20));
      grip.dispatchEvent(pointer('pointermove', 150));
      grip.dispatchEvent(pointer('pointercancel', 150));
      await flushPromises();
      expect(shownLabels()).toEqual(labels(rows));
      expect(wrapper.emitted('reorder')).toBeUndefined();
    });
  });

  it('renders on the server', async () => {
    const app = createSSRApp({
      render: () => h(SortableList, { items: rows, ariaLabel: 'Navigation' }),
    });
    const html = await renderToString(app);
    expect(html).toContain('role="list"');
    expect(html).toContain(rows[0]!.label);
  });

  describe('arrowKeys', () => {
    const press = (key: string, init = {}) =>
      handles()[1]!.trigger('keydown', { key, ...init });

    it('needs Alt unless asked', async () => {
      mountList({ hideMoves: true });
      await press('ArrowUp');
      expect(wrapper.emitted('reorder')).toBeUndefined();
      expect(handles()[1]!.attributes('aria-keyshortcuts')).toBe(
        'Alt+ArrowUp Alt+ArrowDown',
      );
    });

    it('moves the row with the arrow key alone, and still with Alt', async () => {
      mountList({ arrowKeys: true, hideMoves: true });
      expect(handles()[1]!.attributes('aria-keyshortcuts')).toBe(
        'ArrowUp ArrowDown',
      );
      await press('ArrowUp');
      expect(lastReorder()).toMatchObject({ from: 1, to: 0 });
      await press('ArrowDown', { altKey: true });
      expect(lastReorder()).toMatchObject({ from: 1, to: 2 });
    });

    it.each(['ctrlKey', 'metaKey', 'shiftKey'])(
      'leaves the arrows with %s to the browser',
      async modifier => {
        mountList({ arrowKeys: true });
        await press('ArrowUp', { [modifier]: true });
        expect(wrapper.emitted('reorder')).toBeUndefined();
      },
    );
  });

  describe('move', () => {
    const move = (from: number, to: number) =>
      (wrapper.vm as unknown as { move(a: number, b: number): void }).move(
        from,
        to,
      );

    it('moves a row from outside, as its own controls do', async () => {
      mountList();
      move(0, 2);
      await flushPromises();
      const expected = [1, 2, 0, 3].map(i => rows[i]!);
      expect(shownLabels()).toEqual(labels(expected));
      expect(lastUpdate()).toEqual(expected);
      expect(lastReorder()).toMatchObject({ from: 0, to: 2, item: rows[0] });
      expect(live()).toBe(`${rows[0]!.label}, moved to position 3 of 4`);
      expect(document.activeElement).toBe(document.body);
    });

    it.each([
      [1, 1],
      [0, -1],
      [3, 4],
      [9, 0],
    ])('does nothing from %i to %i', async (from, to) => {
      mountList();
      move(from, to);
      await flushPromises();
      expect(wrapper.emitted('reorder')).toBeUndefined();
      expect(live()).toBe('');
    });

    it('does nothing in a disabled list', () => {
      mountList({ disabled: true });
      move(0, 1);
      expect(wrapper.emitted('reorder')).toBeUndefined();
    });
  });

  it('leaves out the controls of a disabled list when asked', async () => {
    mountList({ disabled: true });
    expect(handles()).toHaveLength(4);
    await wrapper.setProps({ hideDisabled: true });
    expect(wrapper.findAll('button')).toHaveLength(0);
    await wrapper.setProps({ disabled: false });
    expect(wrapper.findAll('button')).toHaveLength(12);
  });

  it('never shows the rows of two sets together', async () => {
    mountList();
    const next = [{ id: 'new', label: venues[0].name }];
    await wrapper.setProps({ items: next });
    expect(shownLabels()).toEqual(labels(next));
  });
});
