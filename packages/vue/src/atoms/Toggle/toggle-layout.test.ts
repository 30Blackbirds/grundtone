// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import GTToggle from './Toggle.vue';

// A message under the switch must not move the switch. Only a browser knows,
// and it reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const LONG = 'Plays as soon as you turn it on, also when the room is empty';

// The coverage run in CI has no browser; the test job has.
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'toggle-layout.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('a switch with a message', () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch();
  });
  afterAll(async () => {
    await browser?.close();
  });

  async function switchAt(props: object, width: number) {
    const html = await renderToString(createSSRApp(GTToggle, props));
    const page = await browser.newPage();
    await page.setContent(
      `<style>${CSS}</style><div style="width:${width}px">${html}</div>`,
    );
    const box = await page.locator('.gt-toggle').boundingBox();
    await page.close();
    return box;
  }

  it.each([
    ['a short label', 'Sound', 600],
    ['a short label where it is narrow', 'Sound', 240],
    ['a label of two lines', 'Play the encore of every concert again', 240],
    ['no label', undefined, 600],
  ])('stays where it is with %s', async (_, label, width) => {
    const alone = await switchAt({ label }, width);
    expect(await switchAt({ label, helpText: LONG }, width)).toEqual(alone);
    expect(await switchAt({ label, errorText: LONG }, width)).toEqual(alone);
  });

  // For example in a table row that opens something.
  it('keeps a click to itself when it is disabled', async () => {
    const html = await renderToString(
      createSSRApp(GTToggle, { label: 'Sound', disabled: true }),
    );
    const page = await browser.newPage();
    await page.setContent(
      `<style>${CSS}</style><div onclick="document.title = 'clicked'">${html}</div>`,
    );
    const { x, y } = (await page.locator('.gt-toggle').boundingBox())!;
    await page.mouse.click(x + 10, y + 10);
    expect(await page.title()).toBe('');
    expect(
      await page
        .locator('.gt-toggle')
        .evaluate(toggle => getComputedStyle(toggle).pointerEvents),
    ).toBe('auto');
    await page.close();
  });
});
