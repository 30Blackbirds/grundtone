// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import GTBulkActionBar from './BulkActionBar.vue';

// Where a sticky bar lies in a scrolling box. Only a browser knows, and it
// reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

type Place = 'box' | 'modal' | 'pane in a modal';

const markup = (width: number, place: Place) =>
  renderToString(
    createSSRApp({
      render: () =>
        h(
          'div',
          { class: place === 'pane in a modal' ? 'gt-modal__body' : '' },
          h(
            'div',
            {
              id: 'box',
              class: place === 'modal' ? 'gt-modal__body' : '',
              style: `width:${width}px;height:300px;overflow:auto`,
            },
            [
              h('div', { style: 'height:800px' }),
              h('div', { id: 'last', style: 'height:20px' }),
              h(
                GTBulkActionBar,
                { position: 'sticky', count: 3, label: '3 selected' },
                () => h('button', { style: 'flex:none;width:250px' }, 'Delete'),
              ),
            ],
          ),
        ),
    }),
  );

// The coverage run in CI has no browser; the test job has.
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'sticky-layout.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('a sticky bar in a scrolling box', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  });
  afterAll(async () => {
    await browser?.close();
  });

  async function measure(width: number, place: Place) {
    const page = await browser.newPage();
    await page.setContent(`<style>${CSS}</style>${await markup(width, place)}`);
    const result = await page.evaluate(() => {
      const rect = (s: string) =>
        document.querySelector(s)!.getBoundingClientRect();
      const box = document.querySelector('#box')!;
      const bar = '.gt-bulk-action-bar';
      const atTop = rect('#box').bottom - rect(bar).bottom;
      box.scrollTop = box.scrollHeight;
      return {
        atTop,
        atEnd: rect('#box').bottom - rect(bar).bottom,
        lastAboveBar: rect('#last').bottom <= rect(bar).top,
        inside: rect(bar).width <= rect('#box').width,
        sideways: box.scrollWidth > box.clientWidth,
        actionsBelowCount:
          rect(`${bar}__actions`).top >= rect(`${bar}__count`).bottom,
      };
    });
    await page.close();
    return result;
  }

  it.each([
    [800, 'box', false],
    [340, 'box', true],
    [340, 'modal', true],
    [800, 'pane in a modal', false],
    [340, 'pane in a modal', true],
  ] as const)(
    'keeps to the bottom edge and covers nothing at %ipx in a %s',
    async (width, place, actionsBelowCount) => {
      expect(await measure(width, place)).toEqual({
        atTop: 0,
        atEnd: 0,
        lastAboveBar: true,
        inside: true,
        sideways: false,
        actionsBelowCount,
      });
    },
  );
});
