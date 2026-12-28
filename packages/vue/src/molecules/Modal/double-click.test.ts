// @vitest-environment node
import { existsSync } from 'node:fs';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// What a second click hits is up to the browser, which jsdom does not imitate.
const path = pathFrom(import.meta.url);

const ENTRY = `
import { createApp, h, ref } from 'vue';
import GTModal from '${path('./Modal.vue')}';
import GTDrawer from '${path('../Drawer/Drawer.vue')}';
import GTConfirmDialog from '${path('../ConfirmDialog/ConfirmDialog.vue')}';

const shown = {
  confirm: (p, close) => h(GTConfirmDialog, {
    ...p, title: '${bands[0]!.name}', message: 'Delete?', confirmLabel: 'Yes',
    onConfirm: close,
  }),
  modal: (p, close) => h(GTModal, { ...p, title: '${bands[0]!.name}' },
    () => h('button', { onClick: close }, 'Yes')),
  // Works for a while with the button disabled, so later clicks are not heard.
  slow: (p, close) => h(GTModal, { ...p, title: '${bands[0]!.name}' },
    () => h('button', { onClick: e => {
      e.target.disabled = true;
      setTimeout(close, 800);
    } }, 'Yes')),
  drawer: (p, close) => h(GTDrawer, { ...p, ariaLabel: '${bands[0]!.name}' },
    () => h('button', { onClick: close }, 'Yes')),
};
window.hits = 0;
window.show = (name, removed) => {
  const open = ref(true);
  const close = () => (open.value = false);
  const props = () => ({ open: removed || open.value, 'onUpdate:open': close });
  createApp({
    render: () => [
      h('button', {
        id: 'under', style: 'position:fixed;inset:0;width:100%',
        onClick: () => window.hits++,
      }),
      removed && !open.value ? null : shown[name](props(), close),
    ],
  }).mount('#app');
};
`;

// The bundle has no styles: the layers, and that a closing one lets clicks through.
const STYLE = `
  .gt-modal, .gt-drawer { position: fixed; inset: 0; z-index: 1; }
  :root { --z-modal: 2; }
`;

describe.each(['chromium', 'webkit'] as const)('a double-click in %s', name => {
  const installed = existsSync(engines[name].executablePath());
  if (!installed) {
    console.warn(
      `double-click.test.ts: ${name} is not installed, SKIPPED ` +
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

  async function clickYes(layer: string, removed = false) {
    page = await browser.newPage();
    await page.setContent(`<style>${STYLE}</style><div id="app"></div>`);
    await page.addScriptTag({ content: script });
    await page.evaluate(
      ([l, r]) => (window as never as { show: Function }).show(l, r),
      [layer, removed] as const,
    );
    const box = (await page
      .getByRole('button', { name: 'Yes' })
      .boundingBox())!;
    const spot = [box.x + box.width / 2, box.y + box.height / 2] as const;
    await page.mouse.click(...spot);
    // In every frame: a locator looks only twice a second after a while.
    await page.waitForFunction(
      () => !document.querySelector('[role="dialog"], [role="alertdialog"]'),
    );
    return spot;
  }
  const hits = () =>
    page.evaluate(() => (window as never as { hits: number }).hits);

  it.each([
    ['confirm', false],
    ['modal', false],
    ['drawer', false],
    ['modal', true],
  ])('that closes a %s hits nothing under it (v-if: %s)', async (...args) => {
    const spot = await clickYes(...args);
    await page.mouse.click(...spot);
    expect(await hits()).toBe(0);
    await page.close();
  });

  it('is covered from the moment the dialog closes, however slow', async () => {
    const spot = await clickYes('slow');
    await page.waitForTimeout(150);
    await page.mouse.click(...spot);
    expect(await hits()).toBe(0);
    await page.close();
  });

  it('is over after half a second, and is only for that spot', async () => {
    const [x, y] = await clickYes('modal');
    await page.mouse.click(x + 60, y + 60);
    expect(await hits()).toBe(1);
    await page.waitForTimeout(600);
    await page.mouse.click(x, y);
    expect(await hits()).toBe(2);
    await page.close();
  });
});
