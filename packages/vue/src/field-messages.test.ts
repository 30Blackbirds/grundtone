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
  GTItemPicker,
  GTOtpInput,
  GTPasswordInput,
  GTRadioGroup,
  GTSelect,
  GTTagInput,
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
  ['GTItemPicker', GTItemPicker, {}],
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

  // GTToggle has no `required`: off is an answer too.
  it.each([
    ...FIELDS.filter(([name]) => name !== 'GTToggle'),
    ['GTTagInput', GTTagInput, {}] as [string, Component, object],
  ])('%s: a mark at the label when it is required', (_name, c, props) => {
    const marks = (required: boolean) =>
      mount(c, { props: { label: LABEL, required, ...props } }).findAll(
        '[class$="__required"]',
      );
    expect(marks(false)).toHaveLength(0);
    const [mark, ...more] = marks(true);
    expect(more).toHaveLength(0);
    // The style draws the star: the text is the label alone, also at its end.
    // GTCheckboxGroup and GTItemPicker add hidden text after it.
    expect(mark!.element.parentElement!.textContent!.trimStart()).toMatch(
      new RegExp(`^${LABEL}(,|$)`),
    );
    expect(mark!.element.textContent).toBe('');
    const star = rules.get(`.${mark!.classes()[0]}:empty:before`);
    expect(star!.get('content')).toMatch(/^['"] \*['"]$/);
    // The control says it is required, so the star is not read too.
    expect(mark!.attributes('aria-hidden')).toBe('true');
    expect(rules.get(`.${mark!.classes()[0]}`)!.has('color')).toBe(true);
  });

  it.each([
    ['GTInput', GTInput, {}],
    ['GTSelect', GTSelect, { options }],
  ] as Array<[string, Component, object]>)(
    '%s: a space between the label and its optional text',
    (_name, c, props) => {
      const label = mount(c, {
        props: { label: LABEL, optionalLabel: '(optional)', ...props },
      }).find('label');
      expect(label.element.textContent!.trim()).toBe(`${LABEL} (optional)`);
    },
  );
});
