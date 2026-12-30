// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import GTTabPanel from './TabPanel.vue';
import GTTabs from './Tabs.vue';

// Tabs in the panel of other tabs, small tabs and tabs that wrap. Only a browser
// applies the styles, and it reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const variants = ['underline', 'segment', 'pill'] as const;

const tabs = (id: string) =>
  bands.map(({ name }, i) => ({ id: `${id}-${i}`, label: name }));

const page = (outer: object, inner: object) =>
  renderToString(
    createSSRApp({
      render: () =>
        h(GTTabs, { id: 'outer', tabs: tabs('outer'), ...outer }, () =>
          h(GTTabPanel, { id: 'outer-0' }, () =>
            h(GTTabs, { id: 'inner', tabs: tabs('inner'), ...inner }),
          ),
        ),
    }),
  );

const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'nested-layout.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('tabs inside tabs', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  });
  afterAll(() => browser?.close());

  /** The styles that the variants set, of the inner tabs. */
  async function innerStyles(html: string) {
    const tab = await browser.newPage({
      viewport: { width: 600, height: 400 },
    });
    await tab.setContent(`<style>${CSS}</style>${html}`);
    const styles = await tab.evaluate(`(() => {
      const list = document.querySelector('#inner > [role=tablist]');
      const pick = (el, pseudo) => {
        const s = getComputedStyle(el, pseudo);
        return [s.content, s.height, s.backgroundColor, s.padding,
          s.borderRadius, s.borderBottom, s.boxShadow, s.gap, s.flex];
      };
      return [list, ...list.children].map(el => [pick(el), pick(el, '::after')]);
    })()`);
    await tab.close();
    return styles;
  }

  it.each(variants)('%s tabs look the same in every variant', async variant => {
    const alone = await innerStyles(await page({ variant }, { variant }));
    for (const outer of variants)
      expect(
        await innerStyles(await page({ variant: outer }, { variant })),
      ).toEqual(alone);
  });

  it.each(variants)(
    '%s: small tabs are 28 px high, and wrap',
    async variant => {
      const tab = await browser.newPage({
        viewport: { width: 200, height: 400 },
      });
      await tab.setContent(
        `<style>${CSS}</style>${await page({}, { variant, size: 'sm', wrap: true })}`,
      );
      const [heights, rows, overflow] = (await tab.evaluate(`(() => {
      const list = document.querySelector('#inner > [role=tablist]');
      const boxes = [...list.children].map(el => el.getBoundingClientRect());
      return [boxes.map(b => b.height), new Set(boxes.map(b => b.top)).size,
        list.scrollWidth - list.clientWidth];
    })()`)) as [number[], number, number];
      await tab.close();
      expect(new Set(heights)).toEqual(new Set([28]));
      expect(rows).toBeGreaterThan(1);
      expect(overflow).toBe(0);
    },
  );
});
