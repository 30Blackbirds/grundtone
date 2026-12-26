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

// The rows of vertical tabs with something after the list. Only a browser can
// size a grid, and it reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

const markup = (tabs: number, panel: number, height?: number) =>
  renderToString(
    createSSRApp({
      render: () =>
        h('div', { style: height ? `height: ${height}px` : '' }, [
          h(
            GTTabs,
            {
              id: 'tabs',
              style: height ? 'height: 100%' : '',
              orientation: 'vertical',
              ariaLabel: 'Bands',
              modelValue: '0',
              tabs: Array.from({ length: tabs }, (_, i) => ({
                id: String(i),
                label: bands[i % bands.length]!.name,
              })),
            },
            {
              'after-list': () => h('button', { id: 'add' }, 'Add'),
              default: () =>
                h(GTTabPanel, { id: '0' }, () =>
                  h('div', { id: 'content', style: `height: ${panel}px` }),
                ),
            },
          ),
        ]),
    }),
  );

// The coverage run in CI has no browser; the test job has.
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'after-list-layout.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)(
  'vertical tabs with something after the list',
  () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await chromium.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function measure(...args: Parameters<typeof markup>) {
      const page = await browser.newPage();
      await page.setContent(`<style>${CSS}</style>${await markup(...args)}`);
      const sizes = await page.evaluate(() => {
        const box = (selector: string) =>
          document.querySelector(selector)!.getBoundingClientRect();
        return {
          tabs: box('#tabs').height,
          list: box('[role="tablist"]').height,
          content: box('#content').height,
          addEnd: box('#add').bottom - box('#tabs').top,
        };
      });
      await page.close();
      return sizes;
    }

    it('is as high as a panel that is higher than the list', async () => {
      const { tabs, content } = await measure(4, 600);
      expect(content).toBe(600);
      expect(tabs).toBe(content);
    });

    it('keeps the list in view beside a panel that is too high', async () => {
      const free = await measure(4, 50);
      const { list } = await measure(4, 600, 300);
      expect(list).toBe(free.list);
    });

    it('scrolls a long list and keeps what comes after it in view', async () => {
      const { tabs, list, addEnd } = await measure(30, 50, 300);
      expect(tabs).toBe(300);
      expect(list).toBeLessThan(300);
      expect(addEnd).toBeLessThanOrEqual(300);
    });
  },
);
