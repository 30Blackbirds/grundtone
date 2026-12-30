// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bundle, engines, pathFrom } from '../../../test/browser';

// Sizes and the place of the tooltip. Only a browser can measure them, and it
// reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);
const LABEL = 'Move the song to another setlist';

const ENTRY = `
  import { createApp, h } from 'vue';
  import GTButton from '${file('../Button/Button.vue')}';
  import GTInput from '${file('../Input/Input.vue')}';
  import GTSearchField from '${file('../../molecules/SearchField/SearchField.vue')}';
  import GTSelect from '${file('../Select/Select.vue')}';
  import GTIconButton from '${file('./IconButton.vue')}';
  import GTToastContainer from '${file('../../molecules/Toast/ToastContainer.vue')}';
  import { useToast } from '${file('../../composables/useToast.ts')}';
  window.toast = useToast();
  createApp({
    render: () => [
      h('div', { style: 'display:flex;justify-content:space-between' }, [
        h(GTIconButton, { id: 'start', icon: 'x', label: '${LABEL}' }),
        h(GTIconButton, { id: 'end', icon: 'x', label: '${LABEL}' }),
      ]),
      ['sm', 'md', 'lg'].map(size => h('div', { id: size }, [
        h(GTButton, { size }, () => 'Save'),
        h(GTIconButton, { size, icon: 'x', label: 'Save' }),
      ])),
      h('div', { id: 'fields' }, [
        h(GTIconButton, { size: 'sm', icon: 'x', label: 'Save' }),
        h(GTSelect, { size: 'sm', options: [], 'aria-label': 'Order' }),
        h(GTInput, { size: 'sm', 'aria-label': 'Name' }),
        h(GTSearchField, { size: 'sm', label: 'Search' }),
      ]),
      h('div', { id: 'pressed' }, ['outlined', 'unstyled'].map(variant =>
        h(GTIconButton, { variant, icon: 'x', label: 'Save', 'aria-pressed': 'true' }))),
      h(GTToastContainer),
    ],
  }).mount('#app');
`;

let script: string;
beforeAll(async () => {
  script = await bundle(ENTRY);
}, 60_000);

for (const [name, engine] of Object.entries(engines)) {
  const installed = existsSync(engine.executablePath());
  if (!installed)
    console.warn(
      `icon-button-layout.test.ts: ${name} is not installed, SKIPPED.`,
    );

  describe.skipIf(!installed)(`in ${name}`, () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function open() {
      const page = await browser.newPage({
        viewport: { width: 390, height: 600 },
      });
      await page.setContent(
        `<!doctype html><style>${CSS}</style><div id="app"></div>`,
      );
      await page.addScriptTag({ content: script });
      return page;
    }

    it('is a square as high as a text button', async () => {
      const page = await open();
      for (const size of ['sm', 'md', 'lg']) {
        const [text, icon] = await page.$$eval(`#${size} button`, buttons =>
          buttons.map(b => b.getBoundingClientRect().toJSON()),
        );
        expect(icon.width).toBeCloseTo(icon.height, 0);
        expect(icon.height).toBeCloseTo(text.height, 0);
        expect(icon.height).toBeGreaterThanOrEqual(24);
      }
      await page.close();
    });

    it('is as high as the small fields', async () => {
      const page = await open();
      const heights = await page.$$eval(
        '#fields :is(.gt-icon-button, select, input)',
        controls => controls.map(c => c.getBoundingClientRect().height),
      );
      expect(heights).toHaveLength(4);
      for (const height of heights) expect(height).toBeCloseTo(heights[0]!, 0);
      await page.close();
    });

    it('is filled while pressed, but not when unstyled', async () => {
      const page = await open();
      const fills = await page.$$eval('#pressed button', buttons =>
        buttons.map(b => getComputedStyle(b).backgroundColor),
      );
      expect(fills[0]).not.toBe('rgba(0, 0, 0, 0)');
      expect(fills[1]).toBe('rgba(0, 0, 0, 0)');
      await page.close();
    });

    it.each(['start', 'end'])(
      'keeps the tooltip inside the window, on one line (%s)',
      async id => {
        const page = await open();
        await page.hover(`#${id}`);
        const tooltip = page.getByRole('tooltip', { name: LABEL });
        await tooltip.waitFor();
        // The place is set after the tooltip is drawn.
        await page.waitForFunction(
          () =>
            document
              .querySelector<HTMLElement>('[role=tooltip]')!
              .style.getPropertyValue('--gt-tooltip-shift') !== '0px',
        );
        const { left, right, height, scroll } = await tooltip.evaluate(el => ({
          ...(el.getBoundingClientRect().toJSON() as DOMRect),
          scroll: document.documentElement.scrollWidth,
        }));
        expect(left).toBeGreaterThanOrEqual(7);
        expect(right).toBeLessThanOrEqual(383);
        expect(height).toBeLessThan(35);
        expect(scroll).toBe(390);
        await page.close();
      },
    );

    it('keeps the action of a toast clear of its close button', async () => {
      const page = await open();
      await page.evaluate(() => {
        const w = window as any;
        w.toast('Deleted the setlist and 2 songs inside it', {
          duration: 0,
          action: { label: 'Undo', onClick: () => (w.undone = true) },
        });
      });
      const undo = page.getByRole('button', { name: 'Undo' });
      const close = page.getByRole('button', { name: 'Close' });
      const [a, b] = [
        (await undo.boundingBox())!,
        (await close.boundingBox())!,
      ];
      const overlaps =
        a.x < b.x + b.width &&
        b.x < a.x + a.width &&
        a.y < b.y + b.height &&
        b.y < a.y + a.height;
      expect(overlaps).toBe(false);
      await undo.click();
      expect(await page.evaluate(() => (window as any).undone)).toBe(true);
      expect(await page.locator('.gt-toast').count()).toBe(0);
      await page.close();
    });
  });
}
