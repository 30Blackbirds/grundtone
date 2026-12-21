import { describe, it, expect } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { h } from 'vue';
import Table from './Table.vue';
import type { TableColumn } from './types';

const columns: TableColumn[] = [
  { key: 'band', label: 'Band' },
  { key: 'albums', label: 'Albums', numeric: true },
];
const rows = [
  { band: 'Deep Purple', albums: 22 },
  { band: 'Black Sabbath', albums: 19 },
];

describe('GTTable loading', () => {
  it('renders 5 placeholder rows with the same columns and keeps headers', () => {
    const w = mount(Table, { props: { columns, rows, loading: true } });
    expect(w.findAll('th')).toHaveLength(2);
    const skeleton = w.findAll('tbody tr.table__row--skeleton');
    expect(skeleton).toHaveLength(5);
    for (const tr of skeleton) {
      expect(tr.findAll('td')).toHaveLength(2);
      expect(tr.attributes('aria-hidden')).toBe('true');
    }
    expect(w.text()).not.toContain('Deep Purple');
    expect(skeleton[0].findAll('td')[1].classes()).toContain('table__num');
  });

  it('sets aria-busy on the table only while loading', async () => {
    const w = mount(Table, { props: { columns, rows, loading: true } });
    expect(w.find('table').attributes('aria-busy')).toBe('true');
    await w.setProps({ loading: false });
    expect(w.find('table').attributes('aria-busy')).toBeUndefined();
    expect(w.findAll('tbody tr')).toHaveLength(2);
  });

  it('honours skeletonRows, a select column and stacked labels', () => {
    const w = mount(Table, {
      props: {
        columns,
        rows,
        loading: true,
        skeletonRows: 2,
        selectable: true,
        responsive: true,
      },
    });
    const skeleton = w.findAll('tbody tr');
    expect(skeleton).toHaveLength(2);
    expect(skeleton[0].findAll('td')).toHaveLength(3);
    expect(skeleton[0].find('.table__skeleton--box').exists()).toBe(true);
    expect(skeleton[0].findAll('td')[1].attributes('data-label')).toBe('Band');
    expect(
      w.find('thead input[type="checkbox"]').attributes('disabled'),
    ).toBeDefined();
  });

  it('clamps a negative skeletonRows to none', () => {
    const w = mount(Table, {
      props: { columns, rows, loading: true, skeletonRows: -3 },
    });
    expect(w.findAll('tbody tr')).toHaveLength(0);
  });

  it('announces the loading label in a polite status region', async () => {
    const w = mount(Table, { props: { columns, rows } });
    const status = w.find('[role="status"]');
    expect(status.text()).toBe('');
    await w.setProps({ loading: true });
    await flushPromises();
    expect(status.text()).toBe('Indlæser…');
    await w.setProps({ loading: false });
    expect(status.text()).toBe('');
  });

  it('takes an overridden loading label', async () => {
    const w = mount(Table, {
      props: { columns, rows, loadingLabel: 'Loading' },
    });
    await w.setProps({ loading: true });
    await flushPromises();
    expect(w.find('[role="status"]').text()).toBe('Loading');
  });
});

describe('GTTable empty', () => {
  it('keeps an empty body when no emptyText or #empty is given', () => {
    const w = mount(Table, { props: { columns, rows: [] } });
    expect(w.findAll('tbody tr')).toHaveLength(0);
  });

  it('renders emptyText in one row spanning all columns', () => {
    const w = mount(Table, {
      props: { columns, rows: [], emptyText: 'Ingen bands', selectable: true },
    });
    const td = w.find('tbody td.table__empty');
    expect(td.text()).toBe('Ingen bands');
    expect(td.attributes('colspan')).toBe('3');
  });

  it('renders the #empty slot instead of the text', () => {
    const w = mount(Table, {
      props: { columns, rows: [], emptyText: 'unused' },
      slots: { empty: () => h('strong', 'Nothing yet') },
    });
    const td = w.find('tbody td.table__empty');
    expect(td.find('strong').text()).toBe('Nothing yet');
    expect(td.attributes('colspan')).toBe('2');
  });

  it('shows placeholder rows, not the empty row, while loading', () => {
    const w = mount(Table, {
      props: { columns, rows: [], emptyText: 'Ingen', loading: true },
    });
    expect(w.find('.table__empty').exists()).toBe(false);
    expect(w.findAll('tr.table__row--skeleton')).toHaveLength(5);
  });
});
