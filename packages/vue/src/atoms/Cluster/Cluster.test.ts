import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Cluster from './Cluster.vue';

describe('Cluster', () => {
  it('has md gap, centred items and start justification by default', () => {
    const w = mount(Cluster, { slots: { default: '<span>a</span>' } });
    expect(w.element.tagName).toBe('DIV');
    expect(w.classes()).toEqual([
      'gt-cluster',
      'gt-cluster--gap-md',
      'gt-cluster--align-center',
      'gt-cluster--justify-start',
    ]);
    expect(w.find('span').exists()).toBe(true);
  });

  it('applies gap, align and justify', () => {
    const w = mount(Cluster, {
      props: { gap: 'xs', align: 'baseline', justify: 'between' },
    });
    expect(w.classes()).toEqual(
      expect.arrayContaining([
        'gt-cluster--gap-xs',
        'gt-cluster--align-baseline',
        'gt-cluster--justify-between',
      ]),
    );
  });

  it('renders another element with `as`', () => {
    expect(mount(Cluster, { props: { as: 'ul' } }).element.tagName).toBe('UL');
  });

  it('keeps list semantics on ul and ol, which have no markers', () => {
    const role = (options: object) =>
      mount(Cluster, options).attributes('role');
    expect(role({ props: { as: 'ul' } })).toBe('list');
    expect(role({ props: { as: 'ol' } })).toBe('list');
    expect(role({ props: { as: 'nav' } })).toBeUndefined();
    expect(role({ props: { as: 'ul' }, attrs: { role: 'menu' } })).toBe('menu');
  });
});
