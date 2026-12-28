import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import { bands } from '../../../fixtures/rockfaker';
import {
  GTAddressInput,
  GTAutocomplete,
  GTCheckbox,
  GTCheckboxGroup,
  GTDateInput,
  GTDatePicker,
  GTFileUpload,
  GTFocusPoint,
  GTInput,
  GTOtpInput,
  GTPasswordInput,
  GTRadioGroup,
  GTSelect,
  GTTextarea,
  GTToggle,
} from './index';
import { builtCss, rulesBySelector } from './built-css-rules';

// Every class on a help or error line has a rule in the BUILT CSS
// (dist/index.css) that sets its size and colour, and paragraphs also set
// their own margin. A class without a rule fails silently: the text is
// there, only unstyled. Needs `dist/` (turbo runs `build` before `test`).

const rules = rulesBySelector(builtCss());
const LABEL = 'Label';
const HELP = 'Help line';
const ERROR = 'Error line';
const options = [{ value: 'first', label: bands[0]!.name, hint: HELP }];

const FIELDS: Array<[string, Component, object]> = [
  ['GTInput', GTInput, {}],
  ['GTTextarea', GTTextarea, {}],
  ['GTSelect', GTSelect, { options }],
  ['GTAutocomplete', GTAutocomplete, {}],
  ['GTAddressInput', GTAddressInput, {}],
  ['GTPasswordInput', GTPasswordInput, {}],
  ['GTOtpInput', GTOtpInput, {}],
  ['GTDateInput', GTDateInput, {}],
  ['GTDatePicker', GTDatePicker, {}],
  ['GTFileUpload', GTFileUpload, {}],
  ['GTCheckbox', GTCheckbox, {}],
  ['GTToggle', GTToggle, {}],
  ['GTCheckboxGroup', GTCheckboxGroup, { options }],
  ['GTRadioGroup', GTRadioGroup, { options }],
];
const HELP_ONLY: Array<[string, Component, object]> = [
  ['GTFocusPoint', GTFocusPoint, { src: '/photo.jpg', hint: HELP }],
];

function expectStyled(component: Component, props: object, text: string) {
  const wrapper = mount(component, { props: { label: LABEL, ...props } });
  const lines = wrapper
    .findAll('p, span')
    .filter(el => el.element.childElementCount === 0 && el.text() === text);
  expect(lines.length).toBeGreaterThan(0);
  for (const line of lines) {
    expect(line.classes().length).toBeGreaterThan(0);
    for (const name of line.classes()) {
      const rule = rules.get(`.${name}`);
      expect(rule, `.${name} has no rule`).toBeDefined();
      expect([...rule!.keys()]).toEqual(
        expect.arrayContaining(['font-size', 'color']),
      );
      if (line.element.tagName === 'P') expect(rule!.has('margin')).toBe(true);
    }
  }
}

describe('help and error lines of field components are styled', () => {
  it.each([...FIELDS, ...HELP_ONLY])('%s: help line', (_name, c, props) =>
    expectStyled(c, { helpText: HELP, ...props }, HELP),
  );

  it.each(FIELDS)('%s: error line', (_name, c, props) =>
    expectStyled(c, { errorText: ERROR, ...props }, ERROR),
  );

  it.each([
    ['GTSelect', GTSelect, { options }],
    ['GTAutocomplete', GTAutocomplete, {}],
  ] as const)('%s: required mark', (_name, c, props) => {
    const mark = mount(c as Component, {
      props: { label: LABEL, required: true, ...props },
    }).get('label [aria-hidden="true"]');
    for (const name of mark.classes())
      expect(rules.get(`.${name}`), `.${name} has no rule`).toBeDefined();
  });
});
