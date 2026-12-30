// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// A table scrolls sideways, so its box cuts off what is in it, also downwards.
// What is seen is layout, which only a browser has. It reads the BUILT CSS.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
import { createApp, h } from 'vue';
import GTOverflowMenu from '${file('./OverflowMenu.vue')}';
import GTTable from '${file('../Table/Table.vue')}';
window.picked = [];
createApp({
  render: () => h('div', { style: 'padding:20px;height:2000px' }, [
    h(GTTable, {
      columns: [{ key: 'name', label: 'Name' }, { key: 'menu', label: 'Menu' }],
      rows: ${JSON.stringify(bands.slice(0, 2).map(b => ({ name: b.name })))},
      style: 'width:360px',
    }, {
      'cell-menu': ({ row }) => h(GTOverflowMenu, {
        ariaLabel: 'Menu of ' + row.name,
        items: ['Open', 'Rename', 'Copy', 'Move', 'Delete'].map(label => ({ label })),
        onSelect: item => window.picked.push(item.label),
      }),
    }),
  ]),
}).mount('#app');
`;

let script: string;
beforeAll(async () => {
  script = await bundle(ENTRY);
}, 60_000);

for (const [name, engine] of Object.entries(engines)) {
  const installed = existsSync(engine.executablePath());
  if (!installed)
    console.warn(`top-layer.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`GTOverflowMenu in a table, ${name}`, () => {
    let browser: Browser;
    let page: Page;
    beforeAll(async () => {
      browser = await engine.launch();
      page = await browser.newPage({ viewport: { width: 700, height: 600 } });
      await page.setContent(
        `<!doctype html><style>${CSS} body{margin:0}</style><div id="app"></div>`,
      );
      await page.addScriptTag({ content: script });
    });
    afterAll(async () => {
      await browser?.close();
    });

    const trigger = () => page.getByRole('button', { name: bands[1]!.name });
    const menu = () => page.getByRole('menu');
    /** Under the trigger, 2px away, and with their right sides in line. */
    const gaps = async () => {
      const [a, b] = await Promise.all([
        trigger().boundingBox(),
        menu().boundingBox(),
      ]);
      return [b!.y - a!.y - a!.height, b!.x + b!.width - a!.x - a!.width];
    };

    it('is seen in full, and does not make the table scroll', async () => {
      await trigger().click();
      // Hit testing, which respects what a box cuts off.
      const seen = await menu().evaluate(el =>
        Array.from(el.querySelectorAll('[role=menuitem]')).every(item => {
          const { x, y, width, height } = item.getBoundingClientRect();
          const hit = document.elementFromPoint(x + width / 2, y + height / 2);
          return item.contains(hit);
        }),
      );
      expect(seen).toBe(true);
      const [below, side] = await gaps();
      expect(below).toBeCloseTo(2, 0);
      expect(side).toBeCloseTo(0, 0);
      const box = await page.$eval('.table-wrapper', el => [
        el.scrollHeight - el.clientHeight,
        el.scrollTop,
      ]);
      expect(box).toEqual([0, 0]);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    });

    it('follows its trigger when the page scrolls', async () => {
      await page.evaluate(() => window.scrollTo(0, 30));
      await expect.poll(async () => (await gaps())[0]).toBeCloseTo(2, 0);
    });

    it('is used with the keyboard, and gives focus back', async () => {
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      expect(
        await page.evaluate(() => (window as never as { picked: [] }).picked),
      ).toEqual(['Rename']);
      expect(await menu().count()).toBe(0);
      expect(
        await trigger().evaluate(el => el === document.activeElement),
      ).toBe(true);
    });

    it('opens in the same place again', async () => {
      await trigger().click();
      expect((await gaps())[0]).toBeCloseTo(2, 0);
      expect((await menu().boundingBox())!.height).toBeGreaterThan(150);
    });

    it('closes when its trigger is scrolled away', async () => {
      await page.$eval('.table-wrapper', el => {
        (el as HTMLElement).style.height = '60px';
        el.scrollTop = 999;
      });
      expect(await menu().count()).toBe(1);
      await page.$eval('.table-wrapper', el => (el.scrollTop = 0));
      await expect.poll(() => menu().count()).toBe(0);
    });
  });
}
