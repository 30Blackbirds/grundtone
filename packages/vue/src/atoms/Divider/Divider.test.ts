import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Divider from './Divider.vue';

const BASE = 'gt-divider';

describe('Divider', () => {
  it('renders an <hr> without a label', () => {
    const w = mount(Divider);
    expect(w.element.tagName).toBe('HR');
    expect(w.classes()).toContain(BASE);
  });

  it('defaults to md spacing', () => {
    const w = mount(Divider);
    expect(w.classes()).toContain(`${BASE}--space-md`);
  });

  it('applies every spacing size', () => {
    for (const spacing of [
      'none',
      'xs',
      'sm',
      'md',
      'lg',
      'xl',
      '2xl',
      '3xl',
    ] as const) {
      const w = mount(Divider, { props: { spacing } });
      expect(w.classes()).toContain(`${BASE}--space-${spacing}`);
    }
  });

  it('renders the label prop as readable text', () => {
    const w = mount(Divider, { props: { label: 'eller' } });
    expect(w.element.tagName).toBe('DIV');
    expect(w.classes()).toContain(`${BASE}--labelled`);
    expect(w.find(`.${BASE}__label`).text()).toBe('eller');
  });

  it('prefers the default slot over the label prop', () => {
    const w = mount(Divider, {
      props: { label: 'eller' },
      slots: { default: 'or' },
    });
    expect(w.find(`.${BASE}__label`).text()).toBe('or');
  });

  it('with a label, is not a separator, so the label is not hidden', () => {
    // role="separator" makes children presentational; the label must stay
    // in the accessibility tree.
    const w = mount(Divider, { props: { label: 'eller' } });
    expect(w.attributes('role')).toBeUndefined();
    expect(w.find('hr').exists()).toBe(false);
    expect(w.find('[aria-hidden="true"]').exists()).toBe(false);
  });

  it('has no interactive elements', () => {
    const w = mount(Divider, { props: { label: 'eller' } });
    expect(w.find('button').exists()).toBe(false);
    expect(w.find('a').exists()).toBe(false);
  });
});
