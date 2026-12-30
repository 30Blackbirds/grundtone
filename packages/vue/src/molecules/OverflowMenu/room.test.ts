// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// Where there is room is layout, which only a browser has. It reads the BUILT
// CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

const ENTRY = `
import { createApp, h } from 'vue';
import GTOverflowMenu from '${pathFrom(import.meta.url)('./OverflowMenu.vue')}';
window.show = (panel, before, after) =>
  createApp({
    render: () => h('div', { id: 'panel', style: panel }, [
      h('div', { style: 'height:' + before + 'px' }),
      h(GTOverflowMenu, {
        items: ${JSON.stringify(bands.slice(0, 3).map(b => ({ label: b.name })))},
      }),
      h('div', { style: 'height:' + after + 'px' }),
    ]),
  }).mount('#app');
`;

const chromium = engines.chromium;
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'room.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('GTOverflowMenu, room above and below', () => {
  let browser: Browser;
  let script: string;
  beforeAll(async () => {
    [browser, script] = await Promise.all([chromium.launch(), bundle(ENTRY)]);
  }, 60_000);
  afterAll(async () => {
    await browser?.close();
  });

  const scrolls = (height: number) =>
    `position:relative;width:300px;overflow:auto;height:${height}px`;

  it.each([
    ['up when a panel ends below it', scrolls(300), 250, 400, 'up'],
    ['down when the panel has room', scrolls(300), 60, 400, 'down'],
    ['down over the edge when nothing fits', scrolls(90), 40, 0, 'down'],
    ['down high in the window', '', 100, 900, 'down'],
    ['up low in the window', '', 650, 900, 'up'],
    [
      'up over the edge of a low panel with no room above',
      `margin-top:560px;${scrolls(90)}`,
      40,
      0,
      'up',
    ],
  ])('opens %s', async (_, panel, before, after, expected) => {
    const page = await browser.newPage({
      viewport: { width: 1100, height: 800 },
    });
    await page.setContent(
      `<!doctype html><style>${CSS} body{margin:0}</style><div id="app"></div>`,
    );
    await page.addScriptTag({ content: script });
    await page.evaluate(
      ([a, b, c]) =>
        (window as never as { show: (...x: unknown[]) => void }).show(a, b, c),
      [panel, before, after] as const,
    );
    const trigger = page.getByRole('button', { name: 'More options' });
    await trigger.click();
    const [button, menu] = await Promise.all([
      trigger.boundingBox(),
      page.getByRole('menu').boundingBox(),
    ]);
    expect(menu!.y < button!.y ? 'up' : 'down').toBe(expected);
    await page.close();
  });
});
