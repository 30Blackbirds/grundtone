import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Stack from './Stack.vue';

describe('Stack', () => {
  it('renders a div with the default gap and its slot', () => {
    const w = mount(Stack, { slots: { default: '<p>a</p><p>b</p>' } });
    expect(w.element.tagName).toBe('DIV');
    expect(w.classes()).toEqual(['gt-stack', 'gt-stack--gap-md']);
    expect(w.findAll('p')).toHaveLength(2);
  });

  it.each(['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const)(
    'applies gap %s',
    gap => {
      expect(mount(Stack, { props: { gap } }).classes()).toContain(
        `gt-stack--gap-${gap}`,
      );
    },
  );

  it('renders another element with `as`', () => {
    expect(mount(Stack, { props: { as: 'ul' } }).element.tagName).toBe('UL');
  });
});
