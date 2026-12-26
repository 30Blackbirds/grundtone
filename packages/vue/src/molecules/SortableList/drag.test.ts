// @vitest-environment node
import { existsSync } from 'node:fs';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { people } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// While a row is dragged its element moves in the page. What that does to the
// pointer and to focus is up to the browser, and jsdom does not imitate it.
const path = pathFrom(import.meta.url);
const names = people.slice(0, 4).map(person => person.firstName);

const ENTRY = `
import { createApp, h, ref } from 'vue';
import GTSortableList from '${path('./SortableList.vue')}';
import GTTable from '${path('../Table/Table.vue')}';

const rows = ref(${JSON.stringify(names)}.map(name => ({ id: name, name })));
const set = next => (rows.value = next);
const lists = {
  list: () => h(GTSortableList, {
    modelValue: rows.value, 'onUpdate:modelValue': set,
  }),
  table: () => h(GTTable, {
    columns: [{ key: 'name', label: 'Name' }],
    rows: rows.value, reorderable: true, 'onUpdate:rows': set,
  }),
};
window.outside = [];
document.addEventListener('keydown', e => window.outside.push(e.key));
window.show = name => {
  createApp({ render: () => lists[name]() }).mount('#app');
};
window.order = () => rows.value.map(row => row.name);
`;

type TestWindow = Window & {
  show(name: string): void;
  order(): string[];
  outside: string[];
};

const ROW = 'li, tbody tr';
const GRIP = '[class$="sortable-list__handle"]';

describe.each(['chromium', 'webkit'] as const)('dragging in %s', name => {
  if (!existsSync(engines[name].executablePath())) {
    console.warn(
      `drag.test.ts: ${name} is not installed, SKIPPED ` +
        `(pnpm exec playwright install ${name}).`,
    );
    it.skip(`needs ${name}`, () => {});
    return;
  }

  let browser: Browser;
  let script: string;
  let page: Page;

  beforeAll(async () => {
    [browser, script] = await Promise.all([
      engines[name].launch(),
      bundle(ENTRY),
    ]);
  }, 60_000);
  afterAll(async () => {
    await browser?.close();
  });

  /** Take the grip of row `from` and move it, in steps, over row `to`. */
  async function drag(kind: string, from: number, to: number) {
    await page?.close();
    page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.setContent(
      '<style>.gt-sortable-list { position: relative }</style>' +
        '<div id="app"></div>',
    );
    await page.addScriptTag({ content: script });
    await page.evaluate(k => (window as unknown as TestWindow).show(k), kind);
    const middle = async (selector: string, index: number) => {
      const box = (await page.locator(selector).nth(index).boundingBox())!;
      return [box.x + box.width / 2, box.y + box.height / 2] as const;
    };
    const [, y] = await middle(ROW, to);
    const [x, start] = await middle(GRIP, from);
    await page.mouse.move(x, start);
    await page.mouse.down();
    await page.mouse.move(x, y + (to < from ? -4 : 4), { steps: 12 });
  }
  const order = () =>
    page.evaluate(() => (window as unknown as TestWindow).order());
  const focused = () =>
    page.evaluate(
      grip =>
        [...document.querySelectorAll(grip)].indexOf(document.activeElement!),
      GRIP,
    );

  const [a, b, c, d] = names;
  it.each([
    ['list', 'up', 3, 0, [d, a, b, c]],
    ['list', 'down', 0, 3, [b, c, d, a]],
    ['list', 'up one row', 2, 1, [a, c, b, d]],
    ['table', 'up', 3, 0, [d, a, b, c]],
    ['table', 'down', 0, 3, [b, c, d, a]],
  ])('moves a row of the %s %s', async (kind, _, from, to, expected) => {
    await drag(kind, from, to);
    await page.mouse.up();
    expect(await order()).toEqual(expected);
    expect(await focused()).toBe(to);
    expect(await page.evaluate(() => String(getSelection()))).toBe('');
  });

  it.each(['list', 'table'])(
    'Escape puts a row of the %s back, and closes nothing around it',
    async kind => {
      await drag(kind, 3, 0);
      expect(await page.locator('[class*="--dragging"]').count()).not.toBe(0);
      await page.keyboard.press('Escape');
      await page.mouse.up();
      expect(await page.locator('[class*="--dragging"]').count()).toBe(0);
      expect(await order()).toEqual(names);
      expect(await focused()).toBe(3);
      expect(
        await page.evaluate(() => (window as unknown as TestWindow).outside),
      ).not.toContain('Escape');
    },
  );
});
