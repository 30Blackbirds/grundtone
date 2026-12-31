// @vitest-environment node
import { existsSync } from 'node:fs';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../test/browser';

// One contract for every field: `focus` when it is entered, `blur` when it is
// left, nothing while the user moves between its own parts. Clicks decide focus
// differently per browser (Safari does not focus a button), so real ones.
const path = pathFrom(import.meta.url);

const ENTRY = `
import { createApp, h, ref } from 'vue';
import * as all from '${path('./index.ts')}';

window.show = (name, props) => {
  window.events = [];
  const value = ref(props.modelValue);
  createApp({
    render: () => [
      h('button', { id: 'before' }, 'Before'),
      h(all[name], {
        ...props,
        modelValue: value.value,
        'onUpdate:modelValue': v => (value.value = v),
        onFocus: e => events.push(e.type.replace('in', '')),
        onBlur: e => events.push(e.type.replace('focusout', 'blur')),
      }),
      h('button', { id: 'after', style: 'display: block; margin-top: 400px' }, 'After'),
    ],
  }).mount('#app');
};
`;

const options = bands
  .slice(0, 3)
  .map((band, i) => ({ value: `b${i}`, label: band.name }));

/** The field, how to enter it and clicks that stay inside it. */
const FIELDS: Record<
  string,
  { props?: object; enter: string; inside?: string[] }
> = {
  GTInput: { enter: 'input' },
  GTTextarea: { enter: 'textarea' },
  GTPasswordInput: {
    enter: 'input',
    inside: ['[class$="__toggle"]'],
  },
  GTSelect: { props: { options }, enter: 'select' },
  GTAutocomplete: {
    props: { suggestions: options, minChars: 1, modelValue: 'a' },
    enter: 'input',
    inside: ['[role="option"]'],
  },
  GTAddressInput: { enter: 'input' },
  GTTagInput: {
    props: { modelValue: ['da', 'en', 'sv'] },
    enter: 'input',
    inside: ['[aria-label="Remove en"]', '.gt-tag__label'],
  },
  GTItemPicker: {
    props: {
      modelValue: options.slice(0, 1),
      suggestions: options,
      label: 'Band',
    },
    enter: '[data-part="change"]',
    inside: [
      '[data-part="change"]',
      '[role="combobox"]',
      '.gt-item-picker__foot button',
      '[data-part="remove"]',
      '[data-part="choose"]',
      '[role="option"]',
    ],
  },
  GTSearchField: {
    props: { suggestions: options, minChars: 1, modelValue: 'a' },
    enter: 'input',
    inside: ['button[type="submit"]'],
  },
  GTSlider: {
    props: { modelValue: [20, 80], range: true, label: 'Capacity' },
    enter: '[role="slider"]',
    inside: ['[role="slider"] >> nth=1', '.slider__control', '.slider__label'],
  },
  GTCheckbox: { props: { label: 'Band' }, enter: 'input' },
  GTToggle: { props: { label: 'Band' }, enter: '[role="switch"]' },
  GTCheckboxGroup: {
    props: { options, modelValue: [] },
    enter: 'input',
    inside: ['label:nth-of-type(2)', 'label:nth-of-type(3)'],
  },
  GTRadioGroup: {
    props: { options },
    enter: 'input',
    inside: ['label:nth-of-type(2)', 'label:nth-of-type(3)'],
  },
  GTOtpInput: { enter: 'input', inside: ['input:nth-of-type(3)'] },
  GTDateInput: { enter: 'input', inside: ['input >> nth=2'] },
  GTDatePicker: {
    props: { modelValue: '2026-12-10' },
    enter: 'input',
    inside: [
      '[aria-label="Next month"]',
      '.gt-date-picker__month-label',
      '.gt-date-picker__day >> text="17"',
    ],
  },
};

describe.each(['chromium', 'webkit'] as const)('fields in %s', name => {
  const installed = existsSync(engines[name].executablePath());
  if (!installed) {
    console.warn(
      `focus-and-blur.test.ts: ${name} is not installed, SKIPPED ` +
        `(pnpm exec playwright install ${name}).`,
    );
    it.skip(`needs ${name}`, () => {});
    return;
  }

  let browser: Browser;
  let script: string;
  let page: Page;
  beforeAll(async () => {
    [browser, script] = await Promise.all([
      engines[name].launch(),
      bundle(ENTRY),
    ]);
  }, 60_000);
  afterAll(async () => {
    await browser?.close();
  });

  const events = () =>
    page.evaluate(() => (window as unknown as { events: string[] }).events);

  it.each(Object.entries(FIELDS))(
    '%s says when it is entered and left',
    async (field, { props = {}, enter, inside = [] }) => {
      await page?.close();
      page = await browser.newPage();
      // No stylesheet here: the slider needs a size to be clicked.
      await page.setContent(
        '<style>.slider__control { height: 60px } ' +
          '.slider__thumb { width: 20px; height: 20px }</style><div id="app"></div>',
      );
      await page.addScriptTag({ content: script });
      await page.evaluate(
        ([f, p]) =>
          (window as unknown as { show(f: string, p: object): void }).show(
            f as string,
            p as object,
          ),
        [field, props] as const,
      );
      await page.focus(`#app :not(button#before)${enter} >> nth=0`);
      expect(await events()).toEqual(['focus']);
      for (const part of inside) {
        await page.click(part);
        expect(await events(), `after a click on ${part}`).toEqual(['focus']);
      }
      await page.focus('#after');
      expect(await events()).toEqual(['focus', 'blur']);
    },
  );
});
