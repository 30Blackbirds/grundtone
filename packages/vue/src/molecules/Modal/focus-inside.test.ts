// @vitest-environment node
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { chromium, webkit, type Browser, type Page } from 'playwright';
import { build, type Rollup } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';

// Where focus goes after a click is up to the browser, and jsdom does not
// imitate it. Safari does not focus a button on click and passes over buttons
// on Tab, so the same tests run in WebKit where that is installed.
const path = (file: string) =>
  fileURLToPath(new URL(file, import.meta.url)).replaceAll('\\', '/');

const ENTRY = `
import { createApp, h, ref } from 'vue';
import GTModal from '${path('./Modal.vue')}';
import GTDrawer from '${path('../Drawer/Drawer.vue')}';
import GTCommandPalette from '${path('../CommandPalette/CommandPalette.vue')}';
import { Modal } from '${path('../../../../design-system/src/behaviors/modal.ts')}';

const text = () => h('p', { id: 'text' }, '${bands[0].name}');
const content = () => [
  text(),
  h('input', { id: 'field' }),
  h('button', { id: 'middle' }, 'Save'),
  h('button', { id: 'last' }, 'Cancel'),
];
const layers = {
  modal: p => h(GTModal, { ...p, title: 'Band' }, { default: content }),
  drawer: p => h(GTDrawer, { ...p, ariaLabel: 'Band' }, { default: content }),
  palette: p => h(GTCommandPalette, {
    ...p, groups: [{ label: 'Bands', items: [{ id: 'a', title: 'Open' }] }],
  }),
  empty: p => h(GTModal, { ...p, title: 'Wait', persistent: true }, { default: text }),
  behaviour: () => h('div', { id: 'plain', class: 'modal', style: 'display: none' },
    h('div', { class: 'modal__dialog', role: 'dialog' }, content())),
};

window.show = name => {
  const open = ref(false);
  const set = value => (open.value = value);
  const outside = id => h('button', { id }, 'Outside');
  createApp({
    render: () => [
      outside('before'),
      layers[name]({ open: open.value, 'onUpdate:open': set }),
      outside('after'),
    ],
  }).mount('#app');
  if (name === 'behaviour') new Modal(document.querySelector('#plain')).open();
  else set(true);
};
`;

async function bundle(): Promise<string> {
  const result = (await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [
      {
        name: 'test-entry',
        enforce: 'pre',
        resolveId: id =>
          id.endsWith('test-entry.js') ? path('./entry.virtual.js') : null,
        load(id) {
          if (id.endsWith('entry.virtual.js')) return ENTRY;
          // The styles play no part here and need the build's Sass set-up.
          return id.includes('type=style') ? '' : null;
        },
      },
      vue(),
    ],
    build: {
      write: false,
      minify: false,
      lib: { entry: 'test-entry.js', formats: ['iife'], name: 'Entry' },
    },
  })) as Rollup.RollupOutput[];
  return result[0]!.output[0].code;
}

const engines = { chromium, webkit };

describe.each(['chromium', 'webkit'] as const)('focus in %s', name => {
  const installed = existsSync(engines[name].executablePath());
  if (!installed) {
    console.warn(
      `focus-inside.test.ts: ${name} is not installed, SKIPPED ` +
        `(pnpm exec playwright install ${name}).`,
    );
    it.skip(`needs ${name}`, () => {});
    return;
  }

  let browser: Browser;
  let script: string;
  let page: Page;

  beforeAll(async () => {
    [browser, script] = await Promise.all([engines[name].launch(), bundle()]);
  }, 60_000);
  afterAll(async () => {
    await browser?.close();
  });

  async function show(layer: string) {
    await page?.close();
    page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.setContent('<div id="app"></div>');
    await page.addScriptTag({ content: script });
    await page.evaluate(
      l => (window as unknown as { show(l: string): void }).show(l),
      layer,
    );
    // The dialog takes focus a frame after it opens.
    await page.waitForFunction(() =>
      document.activeElement?.closest('[role="dialog"]'),
    );
  }
  const focusInside = () =>
    page.evaluate(
      () => document.activeElement?.closest('[role="dialog"]') !== null,
    );

  it.each([
    ['modal', '#text'],
    ['modal', '#middle'],
    ['drawer', '#text'],
    ['drawer', '#middle'],
    ['palette', '[class$="__footer"]'],
    ['behaviour', '#text'],
    ['behaviour', '#middle'],
  ])('Escape closes the %s after a click on %s', async (layer, target) => {
    await show(layer);
    await page.click(target);
    expect(await focusInside()).toBe(true);
    await page.keyboard.press('Escape');
    await page.locator('[role="dialog"]').waitFor({ state: 'hidden' });
  });

  it.each(['modal', 'drawer', 'palette', 'behaviour', 'empty'])(
    'Tab stays in the %s after a click on text',
    async layer => {
      await show(layer);
      for (const key of ['Tab', 'Shift+Tab']) {
        await page.click(layer === 'palette' ? '[class$="__footer"]' : '#text');
        for (let press = 1; press <= 5; press++) {
          await page.keyboard.press(key);
          await page.waitForFunction(
            () => document.activeElement?.closest('[role="dialog"]'),
            undefined,
            { timeout: 1000 },
          );
        }
      }
    },
  );
});
