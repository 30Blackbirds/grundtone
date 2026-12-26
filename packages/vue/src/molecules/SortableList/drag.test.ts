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
import GTOverflowMenu from '${path('../OverflowMenu/OverflowMenu.vue')}';

const rows = ref(${JSON.stringify(names)}.map(name => ({ id: name, name })));
const set = next => (rows.value = next);
const list = ref();
const menu = index => h(GTOverflowMenu, {
  items: [{ label: 'Up', value: '-1' }, { label: 'Down', value: '1' }],
  onSelect: ({ value }) => list.value.move(index, index + Number(value)),
});
const lists = {
  list: () => h(GTSortableList, {
    modelValue: rows.value, 'onUpdate:modelValue': set,
  }),
  table: () => h(GTTable, {
    columns: [{ key: 'name', label: 'Name' }],
    rows: rows.value, reorderable: true, 'onUpdate:rows': set,
  }),
  'list with menus': () => h(GTSortableList, {
    ref: list, modelValue: rows.value, 'onUpdate:modelValue': set,
  }, { actions: ({ index }) => menu(index) }),
  'table with menus': () => h(GTTable, {
    ref: list, columns: [{ key: 'name', label: 'Name' }],
    rows: rows.value, reorderable: true, 'onUpdate:rows': set,
  }, { 'cell-name': ({ row }) => [row.name, menu(rows.value.indexOf(row))] }),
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

  async function show(kind: string) {
    await page?.close();
    page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.setContent(
      '<style>.gt-sortable-list { position: relative }</style>' +
        '<div id="app"></div>',
    );
    await page.addScriptTag({ content: script });
    await page.evaluate(k => (window as unknown as TestWindow).show(k), kind);
  }

  /** Take the grip of row `from` and move it, in steps, over row `to`. */
  async function drag(kind: string, from: number, to: number) {
    await show(kind);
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

  it.each(['list with menus', 'table with menus'])(
    'moves a row of the %s from its menu, which keeps focus',
    async kind => {
      await show(kind);
      const trigger = page.locator('[aria-haspopup]');
      // On its way up the browser takes the row itself out of the page, and
      // with it the focus.
      for (const [from, key] of [
        [2, 'Up'],
        [1, 'Up'],
        [0, 'Down'],
      ] as const) {
        const to = key === 'Up' ? from - 1 : from + 1;
        await trigger.nth(from).focus();
        await page.keyboard.press('Enter');
        await page.locator('[role="menuitem"]:focus').waitFor();
        await page.keyboard.press(key === 'Up' ? 'Home' : 'End');
        await page.keyboard.press('Enter');
        await page.waitForFunction(
          text => document.body.textContent?.includes(text),
          `moved to position ${to + 1} of 4`,
        );
        expect(
          await trigger.nth(to).evaluate(el => el === document.activeElement),
        ).toBe(true);
      }
      expect(await order()).toEqual([a, c, b, d]);
    },
  );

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
