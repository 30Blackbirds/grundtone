// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { engines } from '../../../test/browser';
import GTStepper from './Stepper.vue';

// Read from the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

describe.each(Object.entries(engines))('the open stepper (%s)', (_, engine) => {
  // The coverage run in CI has no browser; the test job has.
  it.skipIf(!existsSync(engine.executablePath()))(
    'has the content beside the label when there is room',
    async () => {
      const html = await renderToString(
        createSSRApp({
          render: () =>
            h(
              GTStepper,
              {
                expanded: true,
                beside: true,
                steps: [{ label: 'Book the venue', info: 'Early' }],
              },
              {
                mark: () =>
                  h('i', {
                    id: 'mark',
                    style: 'display: block; width: 12px; height: 12px',
                  }),
                step: () =>
                  h('div', { id: 'content', style: 'height: 200px' }, 'Call'),
              },
            ),
        }),
      );
      const browser = await engine.launch();
      const page = await browser.newPage();
      const measure = async (width: number) => {
        await page.setViewportSize({ width, height: 600 });
        return page.evaluate(() => {
          const box = (selector: string) => {
            const { left, right, top, bottom } = document
              .querySelector(selector)!
              .getBoundingClientRect();
            return { left, right, top, bottom };
          };
          return {
            label: box('.gt-stepper__label'),
            info: box('.gt-stepper__info'),
            content: box('#content'),
            mark: box('#mark'),
            page: document.documentElement.scrollWidth,
          };
        });
      };
      await page.setContent(`<style>body { margin: 0 } ${CSS}</style>${html}`);
      const wide = await measure(800);
      const narrow = await measure(390);
      await browser.close();

      expect(wide.content.left).toBeGreaterThanOrEqual(wide.label.right);
      expect(wide.content.top).toBe(wide.label.top);
      // The content is higher, and does not push the text away from the label.
      expect(wide.info.top - wide.label.bottom).toBeLessThan(10);
      expect(wide.page).toBe(800);
      // In the middle of the 24 px the dot has.
      expect(wide.mark).toEqual({ left: 6, right: 18, top: 6, bottom: 18 });

      expect(narrow.content.left).toBe(narrow.label.left);
      expect(narrow.content.top).toBeGreaterThanOrEqual(narrow.info.bottom);
      expect(narrow.page).toBe(390);
    },
  );
});
