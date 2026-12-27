// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// A toast is outside the dialog that is open, and a dialog that fades out lies
// over the page. Focus and hit testing need a browser, which reads the BUILT
// CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
  import { createApp, h, reactive } from 'vue';
  import GTModal from '${file('../Modal/Modal.vue')}';
  import GTDrawer from '${file('../Drawer/Drawer.vue')}';
  import GTToastContainer from '${file('./ToastContainer.vue')}';
  import { useToast } from '${file('../../composables/useToast.ts')}';

  const layers = { modal: GTModal, drawer: GTDrawer };
  const button = (id, onClick) => h('button', { id, onClick }, id);
  window.log = [];
  window.show = (name, nested) => {
    const state = (window.state = reactive({ open: true, inner: nested }));
    createApp({
      render: () => [
        button('page', () => window.log.push('page')),
        h(layers[name], {
          open: state.open,
          title: '${bands[0]!.name}',
          'onUpdate:open': value => (state.open = value),
        }, () => [
          h('input', { id: 'first' }),
          button('last', () => (state.open = false)),
        ]),
        h(GTModal, {
          open: state.inner,
          title: '${bands[1]!.name}',
          'onUpdate:open': value => (state.inner = value),
        }, () => button('inner', () => {})),
        h(GTToastContainer),
      ],
    }).mount('#app');
  };
  window.toast = () => useToast()('${bands[2]!.name}', {
    duration: 0,
    action: { label: 'Undo', onClick: () => window.log.push('undo') },
  });
`;

type TestWindow = {
  log: string[];
  state: { open: boolean; inner: boolean };
  show(name: string, nested: boolean): void;
  toast(): void;
};

let script: string;
beforeAll(async () => {
  script = await bundle(ENTRY);
}, 60_000);

for (const [name, engine] of Object.entries(engines)) {
  const installed = existsSync(engine.executablePath());
  if (!installed)
    console.warn(
      `toast-and-dialog.test.ts: ${name} is not installed, SKIPPED.`,
    );

  describe.skipIf(!installed)(`a toast and a dialog in ${name}`, () => {
    let browser: Browser;
    let page: Page;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function show(layer: string, nested = false) {
      await page?.close();
      page = await browser.newPage();
      await page.setContent(`<style>${CSS}</style><div id="app"></div>`);
      await page.addScriptTag({ content: script });
      await page.evaluate(
        ([l, n]) => (window as unknown as TestWindow).show(l, n),
        [layer, nested] as const,
      );
      // The first control takes focus a frame after the dialog opens.
      await page.waitForFunction(() =>
        document.activeElement?.matches('[role="dialog"] *'),
      );
    }
    const addToast = () =>
      page.evaluate(() => (window as unknown as TestWindow).toast());
    const log = () =>
      page.evaluate(() => (window as unknown as TestWindow).log);
    const focused = () =>
      page.evaluate(
        () => document.activeElement?.id || document.activeElement?.className,
      );

    it.each(['modal', 'drawer'])(
      'Tab goes from the %s to the toast and back',
      async layer => {
        await show(layer);
        await addToast();
        await page.focus('#last');
        await page.keyboard.press('Tab');
        expect(await focused()).toContain('gt-toast__action');
        // Safari passes over buttons, here as in the dialog itself.
        const passesOver = name === 'webkit';
        await page.keyboard.press('Tab');
        if (!passesOver) {
          expect(await focused()).toContain('gt-toast__close');
          await page.keyboard.press('Tab');
        }
        await page.waitForFunction(() =>
          document.activeElement?.matches('[role="dialog"] *'),
        );
        expect(await focused()).not.toBe('page');
        await page.keyboard.press('Shift+Tab');
        expect(await focused()).toContain('gt-toast__close');
        await page.keyboard.press('Shift+Tab');
        if (!passesOver) await page.keyboard.press('Shift+Tab');
        await page.waitForFunction(() => document.activeElement?.id === 'last');
      },
    );

    it('goes to the toast from the upper of two dialogs only', async () => {
      await show('modal', true);
      await addToast();
      await page.focus('#inner');
      await page.keyboard.press('Tab');
      expect(await focused()).toContain('gt-toast__action');
      await page.keyboard.press('Shift+Tab');
      expect(await focused()).toBe('inner');
    });

    it('gives focus back to the dialog when the toast goes away', async () => {
      await show('modal');
      await addToast();
      await page.focus('#last');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      expect(await log()).toEqual(['undo']);
      await page.waitForFunction(() => document.activeElement?.id === 'last');
      await page.keyboard.press('Escape');
      await page.locator('[role="dialog"]').waitFor({ state: 'hidden' });
    });

    it.each(['modal', 'drawer'])(
      'a click while the %s goes away reaches the page',
      async layer => {
        await show(layer);
        // Holds the animation, so that the click is sure to come during it.
        await page.addStyleTag({
          content: '* { animation-duration: 60s !important; }',
        });
        const box = (await page.locator('#page').boundingBox())!;
        await page.evaluate(() => {
          (window as unknown as TestWindow).state.open = false;
        });
        await page.locator('[class*="-leave-active"]').waitFor();
        await page.mouse.click(box.x + 5, box.y + 5);
        expect(await log()).toEqual(['page']);
      },
    );
  });
}
