// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// What covers what, and when an animation ends, only a browser knows. It reads
// the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
  import { createApp, h } from 'vue';
  import GTModal from '${file('../Modal/Modal.vue')}';
  import GTDrawer from '${file('../Drawer/Drawer.vue')}';
  import GTToastContainer from '${file('./ToastContainer.vue')}';
  import { useToast } from '${file('../../composables/useToast.ts')}';

  const text = lines => h('div', { style: 'height:' + lines * 20 + 'px' }, '${bands[0]!.name}');
  const save = () => h('button', { id: 'save' }, 'Save');
  const layers = {
    modal: lines => h(GTModal, { open: true, title: '${bands[0]!.name}', transition: 'none' },
      { default: () => text(lines), footer: save }),
    drawer: lines => h(GTDrawer, { open: true, ariaLabel: '${bands[0]!.name}' },
      () => [text(lines), save()]),
    none: () => null,
  };
  window.show = (name, lines, position) => createApp({
    render: () => [layers[name](lines), h(GTToastContainer, { position })],
  }).mount('#app');
  window.toast = duration => useToast()('${bands[1]!.name}', { duration });
  window.clear = () => useToast().dismissAll();
`;

type TestWindow = {
  show(name: string, lines: number, position?: string): void;
  toast(duration: number): void;
  clear(): void;
};

let script: string;
beforeAll(async () => {
  script = await bundle(ENTRY);
}, 60_000);

for (const [name, engine] of Object.entries(engines)) {
  const installed = existsSync(engine.executablePath());
  if (!installed)
    console.warn(`phone.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`toasts in ${name}`, () => {
    let browser: Browser;
    let page: Page;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function show(
      args: [name: string, lines: number, position?: string],
      { width = 375, reducedMotion = 'no-preference' as const as string } = {},
    ) {
      await page?.close();
      page = await browser.newPage({
        viewport: { width, height: 667 },
        reducedMotion: reducedMotion as 'reduce',
      });
      await page.setContent(
        `<!doctype html><style>${CSS}</style><div id="app"></div>`,
      );
      await page.addScriptTag({ content: script });
      await page.evaluate(
        a => (window as unknown as TestWindow).show(...a),
        args,
      );
    }
    const toast = async (duration = 0) => {
      await page.evaluate(
        d => (window as unknown as TestWindow).toast(d),
        duration,
      );
      await page.locator('.gt-toast').waitFor();
      // The height is known a frame after the toast is there.
      await page.waitForTimeout(100);
    };
    const box = async (selector: string) =>
      (await page.locator(selector).boundingBox())!;
    const overlap = async (a: string, b: string) => {
      const [x, y] = await Promise.all([box(a), box(b)]);
      return x.y < y.y + y.height && y.y < x.y + x.height;
    };

    it.each(['bottom-center', 'top-center'])(
      'a long dialog on a phone keeps clear of a toast at %s',
      async position => {
        await show(['modal', 60, position]);
        const before = await box('.gt-modal__dialog');
        await toast();
        expect(await overlap('.gt-modal__dialog', '.gt-toast')).toBe(false);
        await page.locator('#save').click({ timeout: 2000 });
        await page.evaluate(() => (window as unknown as TestWindow).clear());
        await page.waitForTimeout(100);
        expect(await box('.gt-modal__dialog')).toEqual(before);
      },
    );

    it('a short dialog stays where it is', async () => {
      await show(['modal', 3]);
      const before = await box('.gt-modal__dialog');
      expect(before.y + before.height / 2).toBeCloseTo(667 / 2, 0);
      await toast();
      expect(await box('.gt-modal__dialog')).toEqual(before);
    });

    it('a dialog on a wide screen stays where it is', async () => {
      await show(['modal', 60], { width: 1000 });
      const before = await box('.gt-modal__dialog');
      await toast();
      expect(await box('.gt-modal__dialog')).toEqual(before);
    });

    it('the end of a drawer can be scrolled clear of a toast', async () => {
      await show(['drawer', 60]);
      await toast();
      await page
        .locator('.gt-drawer__panel')
        .evaluate(panel => panel.scrollTo(0, panel.scrollHeight));
      const [save, shown] = await Promise.all([box('#save'), box('.gt-toast')]);
      expect(save.y + save.height).toBeLessThanOrEqual(shown.y);
    });

    it.each(['no-preference', 'reduce'])(
      'a toast goes away by itself with reduced motion: %s',
      async reducedMotion => {
        await show(['none', 0], { reducedMotion });
        await toast(400);
        await page
          .locator('.gt-toast')
          .waitFor({ state: 'detached', timeout: 3000 });
      },
    );

    // What many apps have for reduced motion. The toast ends with the
    // animation, so it must keep its time.
    it.each(['animation-duration: 1ms', 'animation: none'])(
      'a toast stays as long in an app with * { %s !important }',
      async declaration => {
        await show(['none', 0], { reducedMotion: 'reduce' });
        await page.addStyleTag({
          content: `*, ::before, ::after { ${declaration} !important }`,
        });
        await toast(1200);
        await page.waitForTimeout(500);
        expect(await page.locator('.gt-toast').count()).toBe(1);

        await page.locator('.gt-toast').hover();
        await page.waitForTimeout(1200);
        expect(await page.locator('.gt-toast').count()).toBe(1);

        await page.mouse.move(0, 0);
        await page
          .locator('.gt-toast')
          .waitFor({ state: 'detached', timeout: 3000 });
      },
    );
  });
}
