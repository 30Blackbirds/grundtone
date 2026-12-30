// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bundle, engines, pathFrom } from '../../../test/browser';

// The layout on a phone. Only a browser has a layout and container queries, and
// it reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
  import { createApp, h } from 'vue';
  import GTWeekCalendar from '${file('./WeekCalendar.vue')}';
  import { bands, people } from '${file('../../../../../fixtures/rockfaker.ts')}';
  const at = hour => new Date('2026-12-15T' + hour + ':00:00Z');
  window.show = view => createApp({
    render: () => h(GTWeekCalendar, {
      view, date: at('12'), now: at('12'), timeZone: 'UTC',
      events: [
        { id: 1, start: at('10'), end: at('13'), title: bands[0].name, subtitle: people[0].fullName, tag: 'Loan' },
        { id: 2, start: at('12'), end: at('14'), title: bands[1].name },
      ],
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
    console.warn(`narrow.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`in ${name}`, () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function open(view: string, width = 320) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      await page.setContent(
        `<!doctype html><style>${CSS}</style><div id="app"></div>`,
      );
      await page.addScriptTag({ content: script });
      await page.evaluate(`show('${view}')`);
      return page;
    }

    it('fits a day in the width, with the hours downwards', async () => {
      const page = await open('day');
      const { overflow, first, second } = await page.evaluate(() => {
        const scroller = document.querySelector('.gt-week-calendar__scroller')!;
        const [first, second] = [
          ...document.querySelectorAll('.gt-week-calendar__hour'),
        ].map(el => el.getBoundingClientRect().toJSON());
        return {
          overflow: scroller.scrollWidth - scroller.clientWidth,
          first,
          second,
        };
      });
      expect(overflow).toBe(0);
      expect(second.x).toBe(first.x);
      expect(second.y).toBeGreaterThan(first.y);
      await page.close();
    });

    it('places the events of a day by their time, side by side', async () => {
      const page = await open('day');
      const slot = (await page
        .locator('.gt-week-calendar__cell')
        .first()
        .boundingBox())!;
      const [a, b] = await page.$$eval('.gt-week-calendar__event', events =>
        events.map(e => e.getBoundingClientRect().toJSON()),
      );
      expect(a.height).toBeCloseTo(3 * slot.height, 0);
      expect(b.y - a.y).toBeCloseTo(2 * slot.height, 0);
      expect(b.x).toBeGreaterThanOrEqual(a.right);
      expect(
        await page.locator('.gt-week-calendar__tag').first().isVisible(),
      ).toBe(true);
      await page.close();
    });

    it('moves through the hours of a day with Up and Down', async () => {
      const page = await open('day');
      await page.locator('[data-cell][tabindex="0"]').focus();
      await page.keyboard.press('ArrowDown');
      expect(
        await page.evaluate(
          () => (document.activeElement as HTMLElement).dataset.row,
        ),
      ).toBe('1');
      await page.close();
    });

    it('still turns the week sideways', async () => {
      const page = await open('week');
      const [first, second] = await page.$$eval(
        '.gt-week-calendar__hour',
        hours => hours.map(el => el.getBoundingClientRect().toJSON()),
      );
      expect(second.y).toBe(first.y);
      expect(second.x).toBeGreaterThan(first.x);
      await page.close();
    });
  });
}
