import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import CheckList from './CheckList.vue';

const BASE = 'gt-check-list';
const items = [
  { text: 'Se bookinger', ok: true },
  { text: 'Ændre priser', ok: false },
];

describe('CheckList', () => {
  it('renders a list with explicit list role', () => {
    const w = mount(CheckList, { props: { items } });
    expect(w.element.tagName).toBe('UL');
    expect(w.attributes('role')).toBe('list');
    expect(w.findAll('li')).toHaveLength(2);
  });

  it('marks each item with its state class', () => {
    const w = mount(CheckList, { props: { items } });
    const li = w.findAll('li');
    expect(li[0].classes()).toContain(`${BASE}__item--ok`);
    expect(li[1].classes()).toContain(`${BASE}__item--not-ok`);
  });

  it('gives each state a Danish screen-reader prefix by default', () => {
    const w = mount(CheckList, { props: { items } });
    const sr = w.findAll('.sr-only').map(s => s.text());
    expect(sr).toEqual(['Kan:', 'Kan ikke:']);
  });

  it('reads the state before the text', () => {
    const w = mount(CheckList, { props: { items } });
    expect(w.findAll('li')[1].text()).toBe('Kan ikke: Ændre priser');
  });

  it('lets the state labels be overridden', () => {
    const w = mount(CheckList, {
      props: { items, okLabel: 'Included', notOkLabel: 'Not included' },
    });
    const sr = w.findAll('.sr-only').map(s => s.text());
    expect(sr).toEqual(['Included:', 'Not included:']);
  });

  it('hides the icons from assistive technology', () => {
    const w = mount(CheckList, { props: { items } });
    for (const svg of w.findAll('svg')) {
      expect(svg.attributes('aria-hidden')).toBe('true');
      expect(svg.attributes('focusable')).toBe('false');
    }
  });

  it('draws a different icon per state', () => {
    const w = mount(CheckList, { props: { items } });
    const paths = w.findAll('svg path').map(p => p.attributes('d'));
    expect(paths[0]).not.toBe(paths[1]);
  });

  it('applies the size class', () => {
    const w = mount(CheckList, { props: { items, size: 'sm' } });
    expect(w.classes()).toContain(`${BASE}--sm`);
  });

  it('renders nothing but the list for no items', () => {
    const w = mount(CheckList, { props: { items: [] } });
    expect(w.findAll('li')).toHaveLength(0);
  });
});
