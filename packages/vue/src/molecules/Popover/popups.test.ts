// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { bundle, engines, pathFrom } from '../../../test/browser';

// Where GTPopover and GTContextMenu go, and what real keys and pointers do.
// Layout and focus, which only a browser has. It reads the BUILT CSS.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
import { createApp, h, reactive } from 'vue';
import GTPopover from '${file('./Popover.vue')}';
import GTContextMenu from '${file('../ContextMenu/ContextMenu.vue')}';
import GTToggleGroup from '${file('../ToggleGroup/ToggleGroup.vue')}';
import { GT_ICON_REGISTRY_KEY } from '${file('../../atoms/Icon/index.ts')}';
import { iconRegistry } from '@grundtone/icons';
import GTButton from '${file('../../atoms/Button/Button.vue')}';
const state = window.state = reactive({ props: {}, style: '', lines: 1, view: 'a', picked: '' });
const options = ['a', 'b', 'c'].map(value => ({ value, label: value }));
createApp({
  render: () => h('div', { style: 'height:2000px' }, [
    h('div', { id: 'box', style: 'position:absolute;z-index:1;' + state.style }, [
      h(GTPopover, { label: 'Filter', ...state.props }, {
        default: () => [
          h('input', { 'aria-label': 'Field' }),
          h('div', { style: 'height:' + state.lines * 20 + 'px' }, 'Text'),
        ],
      }),
    ]),
    h('div', { style: 'position:absolute;top:300px;left:0;right:0' }, [
      h(GTContextMenu, {
        items: ['Open', 'Rename', 'Delete'].map(label => ({ label })),
        onSelect: item => (state.picked = item.label),
      }, () => h('a', { href: '#', id: 'row', style: 'display:block;height:100px' }, 'Row')),
    ]),
    h('div', { id: 'after', style: 'position:absolute;top:500px' },
      ['sm', 'md', 'lg'].flatMap(size => [
        h(GTToggleGroup, { ariaLabel: size, size, options, modelValue: state.view,
          'onUpdate:modelValue': v => (state.view = v) }),
        h(GTToggleGroup, { ariaLabel: size + ' icon', size, iconOnly: true, options: [{ value: 'a', label: 'a', icon: 'list' }] }),
        h(GTButton, { size, class: 'b-' + size }, () => 'Button'),
      ])),
  ]),
}).provide(GT_ICON_REGISTRY_KEY, iconRegistry).mount('#app');
`;

let script: string;
beforeAll(async () => {
  script = await bundle(ENTRY);
}, 60_000);

type State = { props: object; style: string; lines: number; picked: string };

for (const [name, engine] of Object.entries(engines)) {
  const installed = existsSync(engine.executablePath());
  if (!installed)
    console.warn(`popups.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`popups in ${name}`, () => {
    let browser: Browser;
    let page: Page;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });
    beforeEach(async () => {
      await page?.close();
      page = await browser.newPage({ viewport: { width: 400, height: 600 } });
      await page.setContent(
        `<!doctype html><style>${CSS} body{margin:0}</style><div id="app"></div>`,
      );
      await page.addScriptTag({ content: script });
    });

    const set = (change: Partial<State>) =>
      page.evaluate(c => {
        Object.assign((window as never as { state: State }).state, c);
      }, change);
    const trigger = () => page.getByRole('button', { name: 'Filter' });
    const panel = () => page.getByRole('dialog');
    const menu = () => page.getByRole('menu');
    const focused = () =>
      page.evaluate(() => {
        const el = document.activeElement!;
        return el.getAttribute('aria-label') ?? el.textContent?.trim();
      });
    async function boxes() {
      await expect.poll(focused).toBe('Field');
      const [a, b] = await Promise.all([
        trigger().boundingBox(),
        panel().boundingBox(),
      ]);
      return { a: a!, b: b! };
    }

    it('puts the panel under the trigger, and over a box that cuts', async () => {
      await set({
        style: 'left:20px;top:20px;width:120px;height:50px;overflow:hidden',
      });
      await trigger().click();
      const { a, b } = await boxes();
      expect(b.y - a.y - a.height).toBeCloseTo(4, 0);
      expect(b.x).toBeCloseTo(a.x, 0);
      // Hit testing, which respects what a box cuts off.
      const seen = await panel().evaluate(el => {
        const { right, bottom } = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(right - 9, bottom - 9));
      });
      expect(seen).toBe(true);
    });

    it('goes above without room below, and stays in the window', async () => {
      await set({ style: 'right:4px;bottom:4px', lines: 5 });
      await page.$eval('#box', el => {
        (el as HTMLElement).style.cssText =
          'position:fixed;z-index:1;right:4px;bottom:4px';
      });
      await trigger().click();
      const { a, b } = await boxes();
      expect(a.y - b.y - b.height).toBeCloseTo(4, 0);
      expect(b.x + b.width).toBeCloseTo(392, 0);
    });

    it('keeps its side when what it holds grows', async () => {
      await set({
        style: 'left:20px;top:200px',
        props: { position: 'top' },
      });
      await trigger().click();
      await boxes();
      await set({ lines: 4 });
      await expect
        .poll(async () => {
          const { a, b } = await boxes();
          return [Math.round(a.y - b.y - b.height), b.height > 80];
        })
        .toEqual([4, true]);
    });

    it('closes on Escape, a click outside, and when Tab leaves it', async () => {
      await set({ style: 'left:20px;top:20px' });
      await trigger().click();
      await boxes();
      await page.keyboard.press('Escape');
      expect(await panel().count()).toBe(0);
      expect(await focused()).toBe('Filter');

      await page.keyboard.press('Enter');
      await boxes();
      // Text in the panel is inside it.
      await panel().getByText('Text').click();
      expect(await panel().count()).toBe(1);
      await page.mouse.click(390, 250);
      expect(await panel().count()).toBe(0);

      await trigger().click();
      await boxes();
      await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
      await expect.poll(() => panel().count()).toBe(0);
      expect(await focused()).toBe('Row');
    });

    it('opens a menu where one right-clicks, and runs it with keys', async () => {
      await page.mouse.click(100, 350, { button: 'right' });
      await expect.poll(focused).toBe('Open');
      const at = (await menu().boundingBox())!;
      expect([Math.round(at.x), Math.round(at.y)]).toEqual([100, 350]);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      expect(await menu().count()).toBe(0);
      expect(
        await page.evaluate(
          () => (window as never as { state: State }).state.picked,
        ),
      ).toBe('Rename');
    });

    it('opens the menu to the left at the right edge', async () => {
      await page.mouse.click(390, 350, { button: 'right' });
      await expect.poll(focused).toBe('Open');
      const { x, width } = (await menu().boundingBox())!;
      expect(x + width).toBeCloseTo(390, 0);
    });

    it('moves the menu on another right click, and closes it on a scroll', async () => {
      await page.mouse.click(20, 310, { button: 'right' });
      await expect.poll(focused).toBe('Open');
      await page.mouse.click(300, 390, { button: 'right' });
      await expect
        .poll(async () => Math.round((await menu().boundingBox())?.y ?? 0))
        .toBe(390);
      expect(await menu().count()).toBe(1);
      await page.evaluate(() => window.scrollTo(0, 40));
      await expect.poll(() => menu().count()).toBe(0);
    });

    it('makes a toggle group as high as a button, and moves with arrows', async () => {
      for (const size of ['sm', 'md', 'lg'])
        for (const name of [size, `${size} icon`]) {
          const group = page.getByRole('radiogroup', { name, exact: true });
          const [a, b] = await Promise.all([
            group.boundingBox(),
            page.locator(`.b-${size}`).boundingBox(),
          ]);
          expect(a!.height, name).toBeCloseTo(b!.height, 0);
        }
      const group = page.getByRole('radiogroup', { name: 'md', exact: true });
      // Safari does not focus what one clicks.
      await group.getByRole('radio', { name: 'b' }).click();
      await group.getByRole('radio', { name: 'b' }).focus();
      await page.keyboard.press('ArrowRight');
      expect(await group.getByRole('radio', { name: 'c' }).isChecked()).toBe(
        true,
      );
    });
  });
}
