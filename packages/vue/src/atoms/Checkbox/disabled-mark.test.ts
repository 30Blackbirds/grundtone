// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium } from 'playwright';
import { describe, expect, it } from 'vitest';
import GTCheckbox from './Checkbox.vue';

// The mark is drawn by the order of the rules in the BUILT CSS.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

// The coverage run in CI has no browser; the test job has.
const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'disabled-mark.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

describe.skipIf(!hasChromium)('a checked and disabled checkbox', () => {
  it('has the fill of a checked one, so that its mark can be seen', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () =>
          [
            { modelValue: true },
            { modelValue: true, disabled: true },
            { modelValue: false, disabled: true },
          ].map(props => h(GTCheckbox, props)),
      }),
    );
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.setContent(`<style>${CSS}</style>${html}`);
    const fills = await page.$$eval('.gt-choice__indicator', boxes =>
      boxes.map(box => getComputedStyle(box).backgroundColor),
    );
    await browser.close();
    expect(fills[1]).toBe(fills[0]);
    expect(fills[2]).not.toBe(fills[0]);
  });
});
