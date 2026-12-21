import { afterEach, describe, it, expect } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { h } from 'vue';
import Table from './Table.vue';
import type { TableColumn, TableEditEvent } from './types';

const columns: TableColumn[] = [
  { key: 'band', label: 'Band', editable: true },
  { key: 'albums', label: 'Albums', numeric: true },
];
const baseRows = () => [
  { band: 'Deep Purple', albums: 22 },
  { band: 'Black Sabbath', albums: 19 },
];

const mounted: VueWrapper[] = [];
afterEach(() => {
  mounted.splice(0).forEach(w => w.unmount());
  document.body.innerHTML = '';
});

function render(props: Record<string, unknown> = {}, slots = {}) {
  const w = mount(Table, {
    props: { columns, rows: baseRows(), ...props },
    slots,
    attachTo: document.body,
  });
  mounted.push(w);
  return w;
}

const cell = (w: VueWrapper, row = 0) =>
  w.findAll('tbody tr')[row].findAll('td')[0];

async function open(w: VueWrapper, key = 'Enter', row = 0) {
  await cell(w, row).trigger('keydown', { key });
  await flushPromises();
  return cell(w, row).find('input');
}

describe('GTTable inline editing', () => {
  it('leaves tables without editable columns as before', () => {
    const w = mount(Table, {
      props: {
        columns: [{ key: 'band', label: 'Band' }],
        rows: baseRows(),
      },
    });
    const td = w.find('tbody td');
    expect(td.attributes('tabindex')).toBeUndefined();
    expect(td.attributes('aria-describedby')).toBeUndefined();
    expect(td.classes()).not.toContain('table__cell--editable');
    expect(w.find('.sr-only[id]').exists()).toBe(false);
    td.trigger('click');
    expect(w.find('tbody input').exists()).toBe(false);
  });

  it('makes editable cells focusable and describes how to edit them', () => {
    const w = render();
    const td = cell(w);
    expect(td.attributes('tabindex')).toBe('0');
    expect(td.classes()).toContain('table__cell--editable');
    const hint = document.getElementById(td.attributes('aria-describedby')!);
    expect(hint?.textContent).toBe('Tryk Enter for at redigere');
    // The numeric column is not editable.
    expect(
      w.find('tbody td.table__num').attributes('tabindex'),
    ).toBeUndefined();
  });

  it.each(['Enter', 'F2'])(
    'opens a focused, labelled text input on %s',
    async key => {
      const w = render();
      const input = await open(w, key);
      expect(input.exists()).toBe(true);
      expect((input.element as HTMLInputElement).value).toBe('Deep Purple');
      expect(input.attributes('aria-label')).toBe('Rediger Band, række 1');
      expect(document.activeElement).toBe(input.element);
      expect(cell(w).attributes('tabindex')).toBeUndefined();
    },
  );

  it('opens on click', async () => {
    const w = render();
    await cell(w).trigger('click');
    await flushPromises();
    expect(cell(w).find('input').exists()).toBe(true);
  });

  it('ignores other keys and keys from elements inside the cell', async () => {
    const w = render(
      {},
      {
        'cell-band': ({ value }: { value: unknown }) =>
          h('a', { href: '#x' }, String(value)),
      },
    );
    await cell(w).trigger('keydown', { key: 'a' });
    await cell(w).find('a').trigger('keydown', { key: 'Enter' });
    expect(w.find('tbody input').exists()).toBe(false);
  });

  it('saves on Enter, emits edit and returns focus to the cell', async () => {
    const w = render();
    const input = await open(w);
    await input.setValue('Rainbow');
    await input.trigger('keydown', { key: 'Enter' });
    await flushPromises();

    const [[e]] = w.emitted('edit') as [[TableEditEvent]];
    expect(e.value).toBe('Rainbow');
    expect(e.previousValue).toBe('Deep Purple');
    expect(e.rowIndex).toBe(0);
    expect(e.column.key).toBe('band');
    expect(e.row).toEqual({ band: 'Deep Purple', albums: 22 });
    expect(cell(w).find('input').exists()).toBe(false);
    expect(document.activeElement).toBe(cell(w).element);
  });

  it('reports the index in rows, not the sorted position', async () => {
    const w = render({ sortBy: 'band' });
    // Sorted: Black Sabbath (index 1) first.
    const input = await open(w);
    await input.setValue('Dio');
    await input.trigger('keydown', { key: 'Enter' });
    const [[e]] = w.emitted('edit') as [[TableEditEvent]];
    expect(e.rowIndex).toBe(1);
    expect(e.previousValue).toBe('Black Sabbath');
  });

  it('cancels on Escape without emitting and restores the value', async () => {
    const w = render();
    const input = await open(w);
    await input.setValue('Rainbow');
    await input.trigger('keydown', { key: 'Escape' });
    await flushPromises();
    expect(w.emitted('edit')).toBeUndefined();
    expect(cell(w).text()).toBe('Deep Purple');
    expect(document.activeElement).toBe(cell(w).element);
  });

  it('closes without emitting when the value did not change', async () => {
    const w = render();
    const input = await open(w);
    await input.trigger('keydown', { key: 'Enter' });
    await flushPromises();
    expect(w.emitted('edit')).toBeUndefined();
    expect(cell(w).find('input').exists()).toBe(false);
  });

  it('keeps the editor open with an accessible error when fail() is called', async () => {
    const w = render({
      onEdit: (e: TableEditEvent) => e.fail('Navnet findes allerede'),
    });
    const input = await open(w);
    await input.setValue('Black Sabbath');
    await input.trigger('keydown', { key: 'Enter' });
    await flushPromises();

    const still = cell(w).find('input');
    expect(still.exists()).toBe(true);
    expect((still.element as HTMLInputElement).value).toBe('Black Sabbath');
    expect(still.attributes('aria-invalid')).toBe('true');
    const err = document.getElementById(still.attributes('aria-describedby')!);
    expect(err?.textContent?.trim()).toBe('Navnet findes allerede');
    expect(cell(w).classes()).toContain('table__cell--invalid');
    expect(document.activeElement).toBe(still.element);
    expect(w.find('[role="status"]').text()).toBe('Navnet findes allerede');
  });

  it('reopens the cell with the rejected value when fail() comes later', async () => {
    let saved: TableEditEvent | undefined;
    const w = render({ onEdit: (e: TableEditEvent) => (saved = e) });
    const input = await open(w);
    await input.setValue('Rainbow');
    await input.trigger('keydown', { key: 'Enter' });
    await flushPromises();
    expect(cell(w).find('input').exists()).toBe(false);

    saved!.fail('Kunne ikke gemme');
    await flushPromises();
    const reopened = cell(w).find('input');
    expect((reopened.element as HTMLInputElement).value).toBe('Rainbow');
    expect(reopened.attributes('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(reopened.element);
  });

  it('waits with a late rejection until the other cell is done', async () => {
    let first: TableEditEvent | undefined;
    const w = render({
      onEdit: (e: TableEditEvent) => {
        first ??= e;
      },
    });
    let input = await open(w, 'Enter', 0);
    await input.setValue('Rainbow');
    await input.trigger('keydown', { key: 'Enter' });
    await flushPromises();

    input = await open(w, 'Enter', 1);
    await input.setValue('Dio');
    first!.fail('Fejl');
    await flushPromises();
    // The second editor keeps what was typed.
    expect((cell(w, 1).find('input').element as HTMLInputElement).value).toBe(
      'Dio',
    );
    await cell(w, 1).find('input').trigger('keydown', { key: 'Escape' });
    await flushPromises();
    expect(cell(w, 0).find('input').attributes('aria-invalid')).toBe('true');
  });

  it('saves when focus leaves the cell', async () => {
    const w = render();
    const input = await open(w);
    await input.setValue('Rainbow');
    await cell(w).trigger('focusout', { relatedTarget: document.body });
    await flushPromises();
    expect((w.emitted('edit') as [[TableEditEvent]])[0][0].value).toBe(
      'Rainbow',
    );
  });

  it('uses the #edit-{key} slot as a custom editor', async () => {
    const w = render(
      {},
      {
        'edit-band': (p: {
          value: unknown;
          update: (v: unknown) => void;
          save: () => void;
          attrs: Record<string, string>;
        }) =>
          h(
            'select',
            {
              ...p.attrs,
              value: p.value,
              onChange: (e: Event) => {
                p.update((e.target as HTMLSelectElement).value);
                p.save();
              },
            },
            [
              h('option', { value: 'Deep Purple' }, 'Deep Purple'),
              h('option', { value: 'Rainbow' }, 'Rainbow'),
            ],
          ),
      },
    );
    await open(w);
    const select = cell(w).find('select');
    expect(select.attributes('aria-label')).toBe('Rediger Band, række 1');
    expect(document.activeElement).toBe(select.element);
    await select.setValue('Rainbow');
    await flushPromises();
    expect((w.emitted('edit') as [[TableEditEvent]])[0][0].value).toBe(
      'Rainbow',
    );
  });

  it('takes overridden hint and editor labels', async () => {
    const w = render({
      editHint: 'Press Enter to edit',
      editLabel: (c: string, r: number) => `Edit ${c} row ${r}`,
    });
    const hint = document.getElementById(
      cell(w).attributes('aria-describedby')!,
    );
    expect(hint?.textContent).toBe('Press Enter to edit');
    const input = await open(w);
    expect(input.attributes('aria-label')).toBe('Edit Band row 1');
  });
});
