import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import Skeleton from './Skeleton.vue';

const bars = (props = {}) =>
  mount(Skeleton, { props }).findAll('.gt-skeleton__bar');

describe('Skeleton', () => {
  it('is one line of text by default, hidden from screen readers', () => {
    const wrapper = mount(Skeleton);
    expect(wrapper.classes()).toEqual(['gt-skeleton', 'gt-skeleton--text']);
    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(bars()).toHaveLength(1);
  });

  it('has a bar per line, for text only', () => {
    expect(bars({ lines: 3 })).toHaveLength(3);
    expect(bars({ shape: 'block', lines: 3 })).toHaveLength(1);
    expect(bars({ shape: 'circle', lines: 3 })).toHaveLength(1);
  });

  it('takes a width, and a height for a block', () => {
    const wrapper = mount(Skeleton, {
      props: { shape: 'block', width: '12rem', height: '4rem' },
    });
    expect(wrapper.attributes('style')).toContain('width: 12rem');
    expect(wrapper.find('.gt-skeleton__bar').attributes('style')).toContain(
      'height: 4rem',
    );
    expect(bars({ height: '4rem' })[0]!.attributes('style')).toBeUndefined();
  });
});
