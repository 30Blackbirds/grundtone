// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { engines } from '../../../test/browser';
import GTTabPanel from './TabPanel.vue';
import GTTabs from './Tabs.vue';
import type { TabsProps } from './types';

// Tabs as wide as their text, and controls beside them. Only a browser can lay
// them out, and it reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

const markup = (props: Partial<TabsProps>, controls: boolean) =>
  renderToString(
    createSSRApp({
      render: () =>
        h(
          GTTabs,
          {
            id: 'tabs',
            tabs: ['All', 'Concerts', 'Rehearsals'].map(label => ({
              id: label,
              label,
            })),
            ...props,
          },
          {
            ...(controls && {
              controls: () =>
                h('div', { id: 'controls', style: 'width: 200px' }, 'Filters'),
            }),
            default: () => h(GTTabPanel, { id: 'All' }, () => 'Everything'),
          },
        ),
    }),
  );

describe.each(Object.entries(engines))('tabs in a row (%s)', (_, engine) => {
  // The coverage run in CI has no browser; the test job has.
  describe.skipIf(!existsSync(engine.executablePath()))('layout', () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function measure(
      width: number,
      props: Partial<TabsProps>,
      controls = false,
    ) {
      const page = await browser.newPage({ viewport: { width, height: 400 } });
      await page.setContent(
        `<style>body { margin: 0 } ${CSS}</style>${await markup(props, controls)}`,
      );
      const boxes = await page.evaluate(() => {
        const box = (selector: string) => {
          const el = document.querySelector(selector);
          if (!el) return { left: 0, right: 0, top: 0, bottom: 0, width: 0 };
          const { left, right, top, bottom, width } =
            el.getBoundingClientRect();
          return { left, right, top, bottom, width };
        };
        return {
          list: box('[role="tablist"]'),
          controls: box('#controls'),
          panel: box('[role="tabpanel"]'),
          page: document.documentElement.scrollWidth,
        };
      });
      await page.close();
      return boxes;
    }

    it('fills the width with segments, unless they fit their text', async () => {
      const full = await measure(800, { variant: 'segment' });
      const fit = await measure(800, { variant: 'segment', fit: true });
      expect(full.list.width).toBe(800);
      expect(fit.list.width).toBeLessThan(400);
      const narrow = await measure(160, { variant: 'segment', fit: true });
      expect(narrow.list.width).toBe(160);
      expect(narrow.page).toBe(160);
    });

    it.each<Partial<TabsProps>>([
      { variant: 'segment', fit: true },
      { variant: 'segment' },
      { variant: 'underline' },
    ])('puts controls at the end of the row: %o', async props => {
      const { list, controls, panel } = await measure(800, props, true);
      expect(controls.right).toBe(800);
      expect(controls.left).toBeGreaterThanOrEqual(list.right);
      expect(controls.top).toBeLessThan(list.bottom);
      expect(panel.top).toBeGreaterThanOrEqual(controls.bottom);
      expect(panel.width).toBe(800);
    });

    it('puts them under the tabs when there is no room for both', async () => {
      const props = { variant: 'segment', fit: true } as const;
      const { list, controls, panel, page } = await measure(320, props, true);
      expect(controls.left).toBe(0);
      expect(controls.top).toBeGreaterThanOrEqual(list.bottom);
      expect(panel.top).toBeGreaterThanOrEqual(controls.bottom);
      expect(page).toBe(320);
    });
  });
});
