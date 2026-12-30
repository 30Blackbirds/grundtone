// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { chromium } from 'playwright';
import { expect, it } from 'vitest';
import GTButton from './Button.vue';

// What is hidden with CSS has no accessible name. Only a browser applies the
// styles, and it reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

const hasChromium = existsSync(chromium.executablePath());
if (!hasChromium)
  console.warn(
    'loading-name.test.ts: chromium is not installed, SKIPPED ' +
      '(pnpm exec playwright install chromium).',
  );

it.skipIf(!hasChromium)(
  'GTButton keeps its name while it loads',
  async () => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(GTButton, { loading: true }, () => 'Save'),
      }),
    );
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage();
      await page.setContent(`<style>${CSS}</style>${html}`);
      expect(await page.getByRole('button', { name: 'Save' }).count()).toBe(1);
    } finally {
      await browser.close();
    }
  },
  30_000,
);
