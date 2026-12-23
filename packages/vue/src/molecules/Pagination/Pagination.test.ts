import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Pagination from './Pagination.vue';
import { paginationItems } from './pages';

const base = { page: 1, pageSize: 25, total: 240 };

function buttons(w: ReturnType<typeof mount>) {
  return w.findAll('button');
}

describe('paginationItems', () => {
  it('lists every page when there are few', () => {
    expect(paginationItems(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('uses an ellipsis for skipped ranges', () => {
    expect(paginationItems(1, 10)).toEqual([1, 2, 'ellipsis', 10]);
    expect(paginationItems(5, 10)).toEqual([
      1,
      'ellipsis',
      4,
      5,
      6,
      'ellipsis',
      10,
    ]);
    expect(paginationItems(10, 10)).toEqual([1, 'ellipsis', 9, 10]);
  });

  it('shows a single skipped page instead of an ellipsis', () => {
    expect(paginationItems(4, 8)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 8]);
  });

  it('respects siblings and handles no pages', () => {
    expect(paginationItems(5, 9, 0)).toEqual([1, 'ellipsis', 5, 'ellipsis', 9]);
    expect(paginationItems(1, 0)).toEqual([]);
  });
});

describe('Pagination', () => {
  it('shows the range in English by default', () => {
    expect(mount(Pagination, { props: base }).text()).toContain('1–25 of 240');
    expect(
      mount(Pagination, { props: { ...base, page: 10 } }).text(),
    ).toContain('226–240 of 240');
  });

  it('shows 0–0 for no rows', () => {
    expect(
      mount(Pagination, { props: { ...base, total: 0 } }).text(),
    ).toContain('0–0 of 0');
  });

  it('is a labelled nav', () => {
    const w = mount(Pagination, { props: base });
    expect(w.element.tagName).toBe('NAV');
    expect(w.attributes('aria-label')).toBe('Pagination');
  });

  it('overrides texts and labels', () => {
    const w = mount(Pagination, {
      props: {
        ...base,
        page: 2,
        showPages: true,
        ariaLabel: 'Pages',
        ofLabel: 'ud af',
        previousLabel: 'Prev',
        nextLabel: 'Next',
        pageAriaLabel: 'Page {page}',
      },
    });
    expect(w.attributes('aria-label')).toBe('Pages');
    expect(w.text()).toContain('26–50 ud af 240');
    expect(buttons(w)[0].text()).toBe('Prev');
    expect(buttons(w).at(-1)!.text()).toBe('Next');
    expect(w.find('[aria-label="Page 3"]').exists()).toBe(true);
  });

  it('disables previous on the first page and next on the last', () => {
    const first = mount(Pagination, { props: base });
    expect(buttons(first)[0].attributes('disabled')).toBeDefined();
    expect(buttons(first)[1].attributes('disabled')).toBeUndefined();
    const last = mount(Pagination, { props: { ...base, page: 10 } });
    expect(buttons(last)[0].attributes('disabled')).toBeUndefined();
    expect(buttons(last)[1].attributes('disabled')).toBeDefined();
  });

  it('emits update:page for previous and next', async () => {
    const w = mount(Pagination, { props: { ...base, page: 3 } });
    await buttons(w)[0].trigger('click');
    await buttons(w)[1].trigger('click');
    expect(w.emitted('update:page')).toEqual([[2], [4]]);
  });

  it('does not emit at the ends', async () => {
    const w = mount(Pagination, { props: base });
    await buttons(w)[0].trigger('click');
    expect(w.emitted('update:page')).toBeUndefined();
  });

  it('hides the page list by default', () => {
    expect(
      mount(Pagination, { props: base }).find('[aria-current]').exists(),
    ).toBe(false);
    expect(buttons(mount(Pagination, { props: base }))).toHaveLength(2);
  });

  it('lists pages with aria-current and an ellipsis, and navigates', async () => {
    const w = mount(Pagination, {
      props: { ...base, page: 5, showPages: true },
    });
    const current = w.find('[aria-current="page"]');
    expect(current.text()).toBe('5');
    expect(w.find('.gt-pagination__ellipsis').attributes('aria-hidden')).toBe(
      'true',
    );
    await w.find('[aria-label="Page 6"]').trigger('click');
    expect(w.emitted('update:page')).toEqual([[6]]);
  });

  it('does not emit when the current page is clicked', async () => {
    const w = mount(Pagination, { props: { ...base, showPages: true } });
    await w.find('[aria-current="page"]').trigger('click');
    expect(w.emitted('update:page')).toBeUndefined();
  });

  it('clamps an out-of-range page', () => {
    const w = mount(Pagination, { props: { ...base, page: 99 } });
    expect(w.text()).toContain('226–240 of 240');
  });

  it('lets the range slot replace the text', () => {
    const w = mount(Pagination, {
      props: base,
      slots: {
        default:
          '<template #default="{ from, to }">{{ from }}-{{ to }}</template>',
      },
    });
    expect(w.find('.gt-pagination__range').text()).toBe('1-25');
  });
});
