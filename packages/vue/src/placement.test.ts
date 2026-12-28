// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../fixtures/rockfaker';
import { bundle, pathFrom } from '../test/browser';

// Where a menu and a tooltip open, and how narrow a field can be. jsdom has no
// layout; the browser reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
  import { createApp, h } from 'vue';
  import GTOverflowMenu from '${file('./molecules/OverflowMenu/OverflowMenu.vue')}';
  import GTSearchField from '${file('./molecules/SearchField/SearchField.vue')}';
  import GTTextarea from '${file('./atoms/Textarea/Textarea.vue')}';
  import GTTooltip from '${file('./atoms/Tooltip/Tooltip.vue')}';
  const components = { GTOverflowMenu, GTSearchField, GTTextarea, GTTooltip };
  window.show = (name, props) => {
    createApp({
      render: () => h(components[name], props,
        name === 'GTTooltip' ? () => h('button', { id: 'trigger' }, 'i') : undefined),
    }).mount('#app');
  };
`;

const installed = existsSync(chromium.executablePath());
if (!installed)
  console.warn('placement.test.ts: chromium is not installed, SKIPPED.');

describe.skipIf(!installed)('placement', () => {
  let browser: Browser;
  let script: string;
  let page: Page;
  beforeAll(async () => {
    [browser, script] = await Promise.all([chromium.launch(), bundle(ENTRY)]);
  }, 60_000);
  afterAll(async () => {
    await browser?.close();
  });

  /** `box` is the style of the element around the component. */
  async function show(name: string, props: object, box: string) {
    await page?.close();
    page = await browser.newPage({ viewport: { width: 1000, height: 600 } });
    await page.setContent(
      `<style>${CSS} body { margin: 0; }</style>` +
        `<div id="box" style="${box}"><div id="app"></div></div>`,
    );
    await page.addScriptTag({ content: script });
    await page.evaluate(
      ([n, p]) =>
        (window as unknown as { show(n: string, p: object): void }).show(n, p),
      [name, props] as const,
    );
  }
  async function rect(selector: string) {
    const { x, y, width, height } = (await page
      .locator(selector)
      .boundingBox())!;
    return { left: x, right: x + width, top: y, bottom: y + height };
  }

  describe('GTOverflowMenu', () => {
    const items = bands.slice(0, 3).map(band => ({ label: band.name }));
    async function open(align: string, box: string) {
      await show('GTOverflowMenu', { items, align }, box);
      await page.click('.gt-overflow-menu__trigger');
      return {
        trigger: await rect('.gt-overflow-menu__trigger'),
        panel: await rect('.gt-overflow-menu__panel'),
      };
    }

    it('keeps align right in a panel at the left of the window', async () => {
      const { trigger, panel } = await open(
        'right',
        'width: 280px; height: 400px; overflow: auto; display: flex; justify-content: flex-end',
      );
      expect(panel.right).toBeCloseTo(trigger.right, 0);
      expect(panel.left).toBeGreaterThanOrEqual(0);
    });

    it('opens to the other side when the window has no room', async () => {
      const left = await open('right', 'padding-left: 10px');
      expect(left.panel.left).toBeCloseTo(left.trigger.left, 0);
      const right = await open(
        'left',
        'display: flex; justify-content: flex-end',
      );
      expect(right.panel.right).toBeCloseTo(right.trigger.right, 0);
    });

    it('opens to the other side when a scrolling panel would cut it', async () => {
      const { trigger, panel } = await open(
        'right',
        'margin-left: 400px; width: 280px; height: 400px; overflow: auto',
      );
      expect(panel.left).toBeCloseTo(trigger.left, 0);
    });
  });

  describe('GTTooltip', () => {
    async function hover(position: string, box: string) {
      await show(
        'GTTooltip',
        { content: bands[0]!.name, trigger: 'hover', delay: 0, position },
        `position: absolute; ${box}`,
      );
      await page.focus('#trigger');
      await page.locator('[role="tooltip"]').waitFor();
      return {
        trigger: await rect('.gt-tooltip-trigger'),
        tip: await rect('[role="tooltip"]'),
        arrow: await rect('.gt-tooltip__arrow'),
      };
    }
    type Rect = Awaited<ReturnType<typeof rect>>;
    const middle = (r: Rect) => (r.top + r.bottom) / 2;

    it('opens to the right and to the left, level with the trigger', async () => {
      const right = await hover('right', 'left: 400px; top: 300px');
      expect(right.tip.left).toBeCloseTo(right.trigger.right + 8, 0);
      expect(middle(right.tip)).toBeCloseTo(middle(right.trigger), 0);
      expect(middle(right.arrow)).toBeCloseTo(middle(right.trigger), 0);
      expect(right.arrow.left).toBeLessThan(right.tip.left);

      const left = await hover('left', 'left: 400px; top: 300px');
      expect(left.tip.right).toBeCloseTo(left.trigger.left - 8, 0);
      expect(middle(left.tip)).toBeCloseTo(middle(left.trigger), 0);
      expect(left.arrow.right).toBeGreaterThan(left.tip.right);
    });

    it('changes side when there is no room', async () => {
      const left = await hover('left', 'left: 4px; top: 300px');
      expect(left.tip.left).toBeCloseTo(left.trigger.right + 8, 0);
      const right = await hover('right', 'right: 4px; top: 300px');
      expect(right.tip.right).toBeCloseTo(right.trigger.left - 8, 0);
    });

    it('opens above or below when neither side has room', async () => {
      await show(
        'GTTooltip',
        {
          content: bands[0]!.name,
          trigger: 'hover',
          position: 'right',
        },
        'position: absolute; left: 60px; top: 300px',
      );
      await page.setViewportSize({ width: 140, height: 600 });
      await page.focus('#trigger');
      const tip = await rect('[role="tooltip"]');
      expect(tip.bottom).toBeLessThan((await rect('#trigger')).top);
      expect(tip.left).toBeGreaterThanOrEqual(0);
    });

    it('stays inside the window at the top and bottom', async () => {
      const top = await hover('right', 'left: 400px; top: 0');
      expect(top.tip.top).toBeGreaterThanOrEqual(7.5);
      expect(middle(top.arrow)).toBeCloseTo(middle(top.trigger), 0);
      const bottom = await hover('right', 'left: 400px; bottom: 0');
      expect(bottom.tip.bottom).toBeLessThanOrEqual(592.5);
    });
  });

  it('GTTextarea opens its suggestions over what is below, and in view', async () => {
    const suggestions = bands
      .slice(0, 6)
      .map(({ name }) => ({ value: name, label: name }));
    await show(
      'GTTextarea',
      { label: 'Comment', modelValue: '@', maxChars: 200, suggestions },
      'width: 300px; height: 190px; overflow: auto; position: absolute; bottom: 0',
    );
    const before = await rect('.gt-textarea-count');
    await page.focus('textarea');
    const area = await rect('textarea');
    const list = await rect('[role="listbox"]');
    expect(list.top - area.bottom).toBeGreaterThanOrEqual(0);
    expect(list.top - area.bottom).toBeLessThan(8);
    expect([list.left, list.right]).toEqual([area.left, area.right]);
    // Nothing moves but the panel, which scrolls to the option.
    const scrolled = await page.$eval('#box', box => box.scrollTop);
    expect((await rect('.gt-textarea-count')).top).toBeCloseTo(
      before.top - scrolled,
      0,
    );
    const option = await rect('[aria-selected="true"]');
    expect(option.bottom).toBeLessThanOrEqual(600);
  });

  describe('GTTextarea without room for its suggestions below', () => {
    const suggestions = bands
      .slice(0, 6)
      .map(({ name }) => ({ value: name, label: name }));
    async function open(box: string, height = 600) {
      await show(
        'GTTextarea',
        { label: 'Comment', modelValue: '@', maxChars: 200, suggestions },
        box,
      );
      await page.setViewportSize({ width: 1000, height });
      await page.focus('textarea');
      return {
        area: await rect('textarea'),
        list: await rect('[role="listbox"]'),
        whole: await page.$eval(
          '[role="listbox"]',
          el => el.scrollHeight <= el.clientHeight,
        ),
      };
    }

    it('opens them above, whole and next to the text', async () => {
      const { area, list, whole } = await open(
        'position: absolute; bottom: 0; width: 300px',
      );
      expect(area.top - list.bottom).toBeGreaterThanOrEqual(0);
      expect(area.top - list.bottom).toBeLessThan(8);
      expect([list.left, list.right]).toEqual([area.left, area.right]);
      expect(whole).toBe(true);
      expect(list.top).toBeGreaterThanOrEqual(0);
    });

    it('opens them above in a panel that would cut them off', async () => {
      const { area, list } = await open(
        'position: absolute; top: 40px; width: 300px; height: 480px; ' +
          'overflow: auto; padding-top: 320px; box-sizing: border-box',
      );
      expect(list.bottom).toBeLessThanOrEqual(area.top);
      expect(list.top).toBeGreaterThanOrEqual(40);
    });

    it('makes the list as high as the room there is', async () => {
      const { area, list, whole } = await open('width: 300px', 270);
      expect(list.top).toBeGreaterThanOrEqual(area.bottom);
      expect(list.bottom).toBeLessThanOrEqual(270);
      expect(whole).toBe(false);
      // The keyboard still reaches the last one, inside the list.
      await page.keyboard.press('ArrowUp');
      const last = await rect('[aria-selected="true"]');
      expect(last.bottom).toBeLessThanOrEqual(list.bottom);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
    });
  });

  it('GTSearchField fits a panel narrower than 27 characters', async () => {
    await show('GTSearchField', {}, 'width: 180px');
    const narrow = await rect('.gt-search-field');
    expect(narrow.right - narrow.left).toBeCloseTo(180, 0);
    // Room enough: still at least 27 characters in a row that shrinks it.
    await show('GTSearchField', {}, 'width: 600px; display: flex');
    const wide = await rect('.gt-search-field');
    expect(wide.right - wide.left).toBeGreaterThan(200);
  });
});
