// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bundle, engines, pathFrom } from '../../../test/browser';

// The input lies unseen over the button. Only a browser can tell that a click
// and the keyboard reach it. Reads the BUILT CSS (dist/index.css).
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);

const ENTRY = `
  import { createApp, h } from 'vue';
  import GTButton from '${file('../Button/Button.vue')}';
  import GTFileUpload from '${file('./FileUpload.vue')}';
  createApp({
    render: () => [
      h(GTButton, { id: 'button', variant: 'outlined' }, () => 'Choose picture'),
      h(GTFileUpload, { compact: true, label: 'Logo', buttonText: 'Choose picture' }),
      h(GTFileUpload, { label: 'Photos' }),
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
    console.warn(`compact.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`in ${name}`, () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    async function open() {
      const page = await browser.newPage();
      await page.setContent(
        `<!doctype html><style>${CSS}</style><div id="app"></div>`,
      );
      await page.addScriptTag({ content: script });
      return page;
    }

    it('shows on the drop zone that the keyboard has reached its input', async () => {
      const page = await open();
      const zone = page.locator('.gt-file-upload__dropzone');
      const outline = () =>
        zone.evaluate(el => getComputedStyle(el).outlineStyle);
      expect(await outline()).toBe('none');
      await page.locator('.gt-file-upload__button-input').focus();
      await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
      expect(
        await zone.locator('input').evaluate(el => el.matches(':focus')),
      ).toBe(true);
      expect(await outline()).toBe('solid');
      await page.close();
    });

    it('is as large as a button, and a click anywhere on it reaches the input', async () => {
      const page = await open();
      const button = (await page.locator('#button').boundingBox())!;
      const box = (await page
        .locator('.gt-file-upload__button')
        .boundingBox())!;
      expect(box.height).toBeCloseTo(button.height, 0);
      expect(box.width).toBeCloseTo(button.width, 0);
      // Not the file dialog itself: that is the browser's, and a test machine
      // may have none.
      for (const [x, y] of [
        [box.x + 4, box.y + 4],
        [box.x + box.width / 2, box.y + box.height / 2],
        [box.x + box.width - 4, box.y + box.height - 4],
      ])
        expect(
          await page.evaluate(
            ([x, y]) => (document.elementFromPoint(x!, y!) as Element).tagName,
            [x, y],
          ),
        ).toBe('INPUT');
      await page.close();
    });

    it('is reached with the keyboard and shows the focus', async () => {
      const page = await open();
      const input = page.locator('.gt-file-upload__button-input');
      const ring = () =>
        page
          .locator('.gt-file-upload__button')
          .evaluate(el => getComputedStyle(el).outlineStyle);
      expect(await ring()).toBe('none');
      await page.locator('#button').focus();
      await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
      expect(await input.evaluate(el => el === document.activeElement)).toBe(
        true,
      );
      expect(await ring()).toBe('solid');
      await page.close();
    });
  });
}
