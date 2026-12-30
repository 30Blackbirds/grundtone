// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h, type Component } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium, type Browser, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import * as grundtone from './index';
import { bands } from '../../../fixtures/rockfaker';

// A label for screen readers is `position: absolute`. Unless the component
// holds it, it is placed against the page: in a list that scrolls, the labels
// below the edge then make the whole page taller. Only a browser knows, and it
// reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../dist/index.css', import.meta.url)),
  'utf8',
);

const names = bands.slice(0, 3).map(band => band.name);
const options = names.map(name => ({ label: name, value: name }));
const slot = { default: () => names[0] };

type Case = [
  name: keyof typeof grundtone,
  props: Record<string, unknown>,
  slots?: Record<string, () => unknown>,
];

const CASES: Case[] = [
  ['GTStatusLamp', { state: 'ok', label: names[0] }],
  ['GTStatusLamp', { state: 'ok', label: names[0], labelHidden: true }],
  ['GTCheckList', { items: [{ text: names[0], ok: true }] }],
  ['GTCopyButton', { value: names[0] }],
  ['GTCountdown', { seconds: 60 }],
  [
    'GTFileUpload',
    {
      multiple: true,
      uploads: [{ id: '1', name: names[0], error: 'x', retryable: true }],
    },
  ],
  ['GTKbd', { keys: 'mod+k' }],
  ['GTSpinner', {}],
  [
    'GTBarChart',
    {
      label: names[0],
      height: 56,
      items: names.map(label => ({ label, value: 1 })),
    },
  ],
  [
    'GTAccordion',
    {},
    {
      default: () => h(grundtone.GTAccordionItem, { heading: names[0]! }, slot),
    },
  ],
  ['GTCheckboxGroup', { options, label: names[0], required: true }],
  [
    'GTFolderList',
    { items: [{ id: '1', name: names[0], count: 2 }], allCount: 2 },
  ],
  [
    'GTNavLink',
    {
      label: names[0],
      dot: true,
      children: [{ label: names[1], href: '#' }],
    },
  ],
  [
    'GTOverflowMenu',
    {
      items: [{ id: '1', label: names[0], dot: true }],
      label: names[0],
      triggerDot: true,
    },
  ],
  ['GTSearchField', { label: names[0] }],
  ['GTSortableList', { items: [{ id: '1', name: names[0] }] }],
  [
    'GTSummaryList',
    {},
    {
      default: () =>
        h(
          grundtone.GTSummaryItem,
          { label: names[0]!, action: 'Edit', actionLabel: names[0] },
          slot,
        ),
    },
  ],
  [
    'GTTable',
    {
      caption: names[0],
      columns: [
        { key: 'name', label: 'Name', labelHidden: true, editable: true },
      ],
      rows: [{ id: 1, name: names[0] }],
    },
  ],
  [
    'GTItemPicker',
    {
      label: names[0],
      required: true,
      multiple: true,
      modelValue: names.map(name => ({ value: name, label: name })),
    },
  ],
  ['GTTagInput', { label: names[0], modelValue: names }],
  [
    'GTTreeView',
    {
      label: names[0],
      items: [
        { id: '1', label: names[0], modified: true, favourite: true, badge: 2 },
      ],
    },
  ],
  ['GTWeekCalendar', { events: [], view: 'week' }],
  ['GTWeekCalendar', { events: [], view: 'month' }],
];

const markup = ([name, props, slots]: Case) =>
  renderToString(
    createSSRApp({
      render: () =>
        h('div', { style: 'height:200px;overflow:auto' }, [
          h('div', { style: 'height:3000px' }),
          h('div', { id: 'part' }, [
            h(grundtone[name] as Component, props, slots),
          ]),
        ]),
    }),
  );

// Parts that scroll what the app puts in them have to hold ITS labels as well.
const long = () => [
  h('div', { style: 'height:3000px' }),
  h('span', { class: 'sr-only', id: 'label' }, names[0]),
];
const SCROLLERS: Case[] = [
  ['GTAppShell', {}, { default: long }],
  ['GTAppShell', {}, { sidebar: long }],
  [
    'GTCard',
    { variant: 'window', title: names[0], fill: true },
    { default: long },
  ],
  ['GTSplitPane', { label: names[0] }, { start: long }],
  ['GTSplitPane', { label: names[0] }, { end: long }],
];

// The coverage run in CI has no browser; the test job has.
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'hidden-labels.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('a label only for screen readers', () => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await chromium.launch();
    page = await browser.newPage();
  });
  afterAll(async () => {
    await browser?.close();
  });

  it.each(CASES)('is held by %s %o', async (...args) => {
    await page.setContent(
      `<!doctype html><style>${CSS}</style>${await markup(args)}`,
    );
    const result = await page.evaluate(() => {
      const part = document.querySelector('#part')!;
      const labels = [...part.querySelectorAll<HTMLElement>('.sr-only')];
      return {
        labels: labels.length,
        loose: labels
          .filter(label => !part.contains(label.offsetParent))
          .map(label => label.outerHTML),
        pageScrolls: document.documentElement.scrollHeight > window.innerHeight,
      };
    });
    expect(result.labels, 'the case shows no hidden label').toBeGreaterThan(0);
    expect(result.loose).toEqual([]);
    expect(result.pageScrolls).toBe(false);
  });

  it.each(SCROLLERS)(
    'from the app is held by the part of %s that scrolls %o',
    async (name, props, slots) => {
      const html = await renderToString(
        createSSRApp({
          render: () => h(grundtone[name] as Component, props, slots),
        }),
      );
      await page.setContent(
        `<!doctype html><style>${CSS}</style>` +
          `<div style="height:300px;display:grid">${html}</div>`,
      );
      const result = await page.evaluate(() => {
        const label = document.querySelector<HTMLElement>('#label')!;
        const holder = label.offsetParent;
        return {
          scrolls: !!holder && holder.scrollHeight > holder.clientHeight,
          pageScrolls:
            document.documentElement.scrollHeight > window.innerHeight,
        };
      });
      expect(result).toEqual({ scrolls: true, pageScrolls: false });
    },
  );
});
