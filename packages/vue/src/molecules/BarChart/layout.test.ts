// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bundle, engines, pathFrom } from '../../../test/browser';

// Sizes and places. Only a browser can measure them, and it reads the BUILT CSS
// (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
  import { createApp, h } from 'vue';
  import GTBarChart from '${file('./BarChart.vue')}';
  window.show = (count, axis) => createApp({
    render: () => h(GTBarChart, {
      label: 'Requests per day', axis, marked: count - 1, height: axis ? 200 : 56,
      items: Array.from({ length: count }, (_, i) => ({
        label: 'Wednesday 30 December, day ' + i, tick: i + '/12', value: [4210, 0, 1][i % 3],
      })),
    }),
  }).mount('#app');
`;

let script: string;
beforeAll(async () => {
  script = await bundle(ENTRY);
}, 60_000);

for (const [name, engine] of Object.entries(engines)) {
  const installed = existsSync(engine.executablePath());
  if (!installed)
    console.warn(`layout.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`in ${name}`, () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function open(count: number, axis: boolean, width = 390) {
      const page = await browser.newPage({ viewport: { width, height: 400 } });
      await page.setContent(
        `<!doctype html><style>${CSS}</style><div id="app"></div>`,
      );
      await page.addScriptTag({ content: script });
      await page.evaluate(`show(${count}, ${axis})`);
      return page;
    }
    const boxes = (page: Awaited<ReturnType<typeof open>>, selector: string) =>
      page.$$eval(selector, els =>
        els
          .map(el => el.getBoundingClientRect().toJSON())
          .filter(box => box.width > 0),
      );

    it.each([28, 90])('fits %s bars in 390px', async count => {
      const page = await open(count, true);
      const scroll = await page.evaluate(() => {
        const { scrollWidth, scrollHeight } = document.documentElement;
        return { scrollWidth, scrollHeight };
      });
      expect(scroll).toEqual({ scrollWidth: 390, scrollHeight: 400 });
      const bars = await boxes(page, '.gt-bar-chart__bar');
      expect(bars).toHaveLength(count);
      for (const [i, bar] of bars.entries())
        if (i) expect(bar.left).toBeGreaterThan(bars[i - 1]!.right);
      const [high, zero, low] = bars;
      expect(zero!.height).toBeGreaterThan(0);
      expect(low!.height).toBeGreaterThan(zero!.height);
      expect(high!.height).toBeGreaterThan(low!.height);
      await page.close();
    });

    it.each([390, 900])('keeps the texts apart at %spx', async width => {
      const page = await open(90, true, width);
      const ticks = await boxes(page, '.gt-bar-chart__tick');
      expect(ticks.length).toBeGreaterThan(2);
      for (const [i, tick] of ticks.entries())
        if (i) expect(tick.left).toBeGreaterThan(ticks[i - 1]!.right);
      await page.close();
    });

    it('shows the value inside the chart, also at the ends', async () => {
      const page = await open(28, false);
      const [plot] = await boxes(page, '.gt-bar-chart__plot');
      for (const x of [plot!.left + 2, plot!.right - 2]) {
        await page.mouse.move(x, plot!.top + 5);
        const [tooltip] = await boxes(page, '.gt-bar-chart__tooltip');
        expect(tooltip!.left).toBeGreaterThanOrEqual(plot!.left - 0.5);
        expect(tooltip!.right).toBeLessThanOrEqual(plot!.right + 0.5);
        expect(tooltip!.top).toBeGreaterThanOrEqual(plot!.top - 0.5);
      }
      await page.close();
    });
  });
}
