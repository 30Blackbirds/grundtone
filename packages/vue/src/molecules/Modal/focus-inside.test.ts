// @vitest-environment node
import { existsSync } from 'node:fs';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// Where focus goes after a click is up to the browser, and jsdom does not
// imitate it. Safari does not focus a button on click and passes over buttons
// on Tab, so the same tests run in WebKit where that is installed.
const path = pathFrom(import.meta.url);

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
  write: p => h(GTModal, { ...p, title: 'Band', initialFocus: '#field' }, {
    default: () => h('form', {
      onSubmit: e => { e.preventDefault(); window.sent = true; },
    }, content()),
  }),
  // The page moves focus itself, here as soon as the field is there.
  own: p => h(GTModal, { ...p, title: 'Band' }, {
    default: () => h('input', { id: 'field', onVnodeMounted: v => v.el.focus() }),
  }),
  // Without a close button, which would come before the field.
  first: p => h(GTModal, { ...p, title: 'Band', persistent: true }, { default: content }),
  firstDrawer: p => h(GTDrawer, { ...p, ariaLabel: 'Band' }, { default: content }),
};

window.show = name => {
  const open = ref(false);
  const set = value => (open.value = value);
  window.hide = () => set(false);
  const outside = id => h('button', {
    id, onKeydown: e => /^(Enter|n)$/.test(e.key) && set(true),
  }, 'Outside');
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
    [browser, script] = await Promise.all([
      engines[name].launch(),
      bundle(ENTRY),
    ]);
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
    ['named by initialFocus', 'write'],
    ['that comes first in a modal', 'first'],
    ['that comes first in a drawer', 'firstDrawer'],
  ])('writes at once in the text field %s', async (_which, layer) => {
    await show(layer);
    await page.evaluate('window.hide()');
    await page.locator('[role="dialog"]').waitFor({ state: 'hidden' });
    // The next task, long before the next frame has to come.
    const active = await page.evaluate(`(async () => {
      document.querySelector('#before').dispatchEvent(
        new KeyboardEvent('keydown', { key: 'n', bubbles: true }));
      await new Promise(resolve => setTimeout(resolve));
      return document.activeElement.id;
    })()`);
    expect(active).toBe('field');
  });

  it('leaves focus on a field that already has it', async () => {
    await show('own');
    await page.evaluate(`new Promise(done =>
      requestAnimationFrame(() => requestAnimationFrame(done)))`);
    await page.keyboard.type('nena');
    expect(await page.inputValue('#field')).toBe('nena');
  });

  it.each(['n', 'Enter'])(
    'keeps the %s that opened the dialog out of its field',
    async key => {
      await show('write');
      await page.keyboard.press('Escape');
      await page.locator('[role="dialog"]').waitFor({ state: 'hidden' });
      await page.focus('#before');
      await page.keyboard.press(key);
      await page.waitForFunction(() => document.activeElement?.id === 'field');
      await page.keyboard.type('nena');
      expect(await page.inputValue('#field')).toBe('nena');
      expect(await page.evaluate('window.sent')).toBeUndefined();
      // Enter in the field is still the field's own.
      await page.keyboard.press('Enter');
      expect(await page.evaluate('window.sent')).toBe(true);
    },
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

  it.each(['modal', 'drawer'])(
    'the Enter that opens the %s does not press a button in it',
    async layer => {
      await show(layer);
      await page.keyboard.press('Escape');
      await page.locator('[role="dialog"]').waitFor({ state: 'hidden' });
      await page.focus('#before');
      await page.keyboard.press('Enter');
      await page.waitForFunction(() =>
        document.activeElement?.closest('[role="dialog"] *:not([tabindex])'),
      );
      expect(await page.locator('[role="dialog"]').count()).toBe(1);
    },
  );
});
