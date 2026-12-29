import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import { GTDatePicker, GTInput, GTOtpInput, GTTextarea } from './index';
import { builtCss, rulesBySelector } from './built-css-rules';

// Needs `dist/` (turbo runs `build` before `test`).
const rules = rulesBySelector(builtCss());

/** The rule a size gives the control: its class alone, or its box inside it. */
const ruleOf = (component: Component, size: string, inner = '') => {
  const wrapper = mount(component, { props: { label: 'Label', size } });
  const name = wrapper
    .findAll('*')
    .flatMap(el => el.classes())
    .find(c => c.endsWith(`--${size}`) && !c.includes('icon'));
  return name && rules.get(`.${name}${inner}`);
};

describe('size of the fields', () => {
  it.each(['sm', 'lg'])(
    'GTTextarea %s has the text and padding of GTInput',
    size => {
      const [area, input] = [ruleOf(GTTextarea, size), ruleOf(GTInput, size)];
      expect(area).toBeDefined();
      expect(area!.get('font-size')).toBe(input!.get('font-size'));
      expect(area!.get('padding')).toBe(input!.get('padding'));
    },
  );

  it.each(['sm', 'md', 'lg'])('GTDatePicker %s is a GTInput', size => {
    const input = mount(GTDatePicker, { props: { size } }).find('input');
    expect(input.classes()).toContain(`gt-input--${size}`);
  });

  it.each(['sm', 'lg'])('GTOtpInput %s has boxes of its own size', size => {
    const boxes = ruleOf(GTOtpInput, size, ' .gt-otp-input__field');
    expect(boxes!.get('width')).toBe(boxes!.get('height'));
  });

  it.each([
    ['GTTextarea', GTTextarea],
    ['GTOtpInput', GTOtpInput],
  ])('%s keeps its classes at the default size', (_name, component) => {
    expect(mount(component).html()).not.toMatch(/--(sm|md|lg)/);
  });
});
