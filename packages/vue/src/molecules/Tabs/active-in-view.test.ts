// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { venues } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// Which tab a row that scrolls shows. Only a browser can scroll, and it reads
// the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);
const TABS = Array.from({ length: 8 }, (_, i) => ({
  id: String(i),
  label: venues[i % venues.length]!.name,
}));

const ENTRY = `
  import { createApp, h, reactive } from 'vue';
  import GTTabs from '${file('./Tabs.vue')}';
  window.show = props => {
    const state = (window.state = reactive(props));
    createApp({
      render: () => h(GTTabs, {
        ...state,
        'onUpdate:modelValue': id => (state.modelValue = id),
      }),
    }).mount('#app');
  };
`;

let script: string;
beforeAll(async () => {
  script = await bundle(ENTRY);
}, 60_000);

for (const [name, engine] of Object.entries(engines)) {
  const installed = existsSync(engine.executablePath());
  if (!installed)
    console.warn(`active-in-view.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`the chosen tab in ${name}`, () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function open(props: object, dir = 'ltr', style = '') {
      const page = await browser.newPage({
        viewport: { width: 390, height: 400 },
      });
      // Below the fold, so that a page that scrolls would show it.
      await page.setContent(
        `<html dir="${dir}"><style>${CSS}</style>` +
          `<div style="height:900px"></div><div id="app" style="${style}"></div>`,
      );
      await page.addScriptTag({ content: script });
      await page.evaluate(p => (window as any).show(p), {
        tabs: TABS,
        modelValue: '7',
        ...props,
      });
      return page;
    }

    const set = (page: Page, props: object) =>
      page.evaluate(p => Object.assign((window as any).state, p), props);

    /** The tabs that can be seen in full, and how far the page has scrolled. */
    const seen = (page: Page) =>
      page.evaluate(() => {
        const list = document.querySelector('[role="tablist"]')!;
        const box = list.getBoundingClientRect();
        const full = [...list.children].filter(tab => {
          const { left, right, top, bottom } = tab.getBoundingClientRect();
          return (
            left >= box.left - 1 &&
            right <= box.right + 1 &&
            top >= box.top - 1 &&
            bottom <= box.bottom + 1
          );
        });
        return { tabs: full.map(({ id }) => id), page: window.scrollY };
      });

    it.each(['underline', 'segment', 'pill'])(
      'is in view from the start, and after a change (%s)',
      async variant => {
        const page = await open({ variant });
        expect((await seen(page)).tabs).toContain('tab-7');
        await set(page, { modelValue: '0' });
        expect((await seen(page)).tabs).toContain('tab-0');
        await set(page, { modelValue: '4' });
        expect(await seen(page)).toEqual({
          tabs: expect.arrayContaining(['tab-4']),
          page: 0,
        });
        await page.close();
      },
    );

    it('is in view from right to left', async () => {
      const page = await open({}, 'rtl');
      expect((await seen(page)).tabs).toContain('tab-7');
      await page.close();
    });

    it('is in view in a vertical list with a height', async () => {
      const page = await open(
        { orientation: 'vertical', style: 'height:100%' },
        'ltr',
        'height:150px',
      );
      expect((await seen(page)).tabs).toContain('tab-7');
      await page.close();
    });

    it('is in view when the tabs come later', async () => {
      const page = await open({ tabs: [] });
      await set(page, { tabs: TABS });
      expect((await seen(page)).tabs).toContain('tab-7');
      await page.close();
    });

    it('leaves the row where it was scrolled to by hand', async () => {
      const page = await open({ modelValue: '0' });
      await page.evaluate(() => {
        document.querySelector('[role="tablist"]')!.scrollLeft = 9999;
      });
      await set(page, { tabs: TABS.map(tab => ({ ...tab })) });
      expect((await seen(page)).tabs).toContain('tab-7');
      await page.close();
    });
  });
}
