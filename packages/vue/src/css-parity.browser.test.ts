// @vitest-environment node
import { existsSync } from 'node:fs';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { builtCss } from './built-css-rules';

// css-parity.test.ts compares rules. This compares what the base styles of
// lists and paragraphs do where one of the two has no rule against them.
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'css-parity.browser.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('the same markup in both styles', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  });
  afterAll(async () => {
    await browser?.close();
  });

  const list = (p: string, block: string, item: string) =>
    `<ul class="${p}${block}"><li class="${p}${item}">Paradiso</li>
      <li class="${p}${item}">Vega</li></ul>`;

  it.each<[string, (p: string) => string]>([
    [
      'the texts under a field',
      p => `<input class="${p}input ${p}input--md"><p class="${p}input-help">As on the poster</p>
        <p class="${p}input-error">Name a venue</p>`,
    ],
    ['a check list', p => list(p, 'check-list', 'check-list__item')],
    ['a navigation', p => list(p, 'nav-list', 'nav-link')],
    [
      'the summary of an accordion section',
      p =>
        `<span>Delivery</span><span class="${p}accordion__summary">Two days</span>`,
    ],
    [
      'a tooltip on an icon',
      p => `<span class="${p}tooltip-trigger">?<span class="${p}tooltip ${p}tooltip--top">
        Doors open an hour before</span></span>`,
    ],
  ])('%s is as large', async (_, markup) => {
    const page = await browser.newPage();
    const sizes = async (prefix: string) => {
      await page.setContent(
        `<style>${builtCss()}</style><main style="display: flow-root">${markup(prefix)}</main>`,
      );
      return Promise.all(
        ['main', 'main > :last-child', 'main > * > :last-child'].map(
          async selector => {
            const found = page.locator(selector).last();
            return (await found.count()) ? found.boundingBox() : null;
          },
        ),
      );
    };
    expect(await sizes('')).toEqual(await sizes('gt-'));
    await page.close();
  });
});
