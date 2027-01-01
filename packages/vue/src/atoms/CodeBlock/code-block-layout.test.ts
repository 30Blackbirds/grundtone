// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { engines } from '../../../test/browser';
import GTCodeBlock from './CodeBlock.vue';

// Read from the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);

describe.each(Object.entries(engines))('the code block (%s)', (_, engine) => {
  // The coverage run in CI has no browser; the test job has.
  it.skipIf(!existsSync(engine.executablePath()))(
    'keeps the copy button in view, and scrolls under a max height',
    async () => {
      const html = await renderToString(
        createSSRApp({
          render: () =>
            h(GTCodeBlock, {
              id: 'block',
              style: 'max-height: 200px',
              label: `server/${'middleware/'.repeat(8)}preview.ts`,
              code: 'const tour = [];\n'.repeat(40),
            }),
        }),
      );
      const browser = await engine.launch();
      const page = await browser.newPage({
        viewport: { width: 390, height: 600 },
      });
      await page.setContent(`<style>body { margin: 0 } ${CSS}</style>${html}`);
      const seen = await page.evaluate(() => {
        const pre = document.querySelector('pre')!;
        const block = document.querySelector('#block')!.getBoundingClientRect();
        pre.scrollTop = pre.scrollHeight;
        return {
          height: block.height,
          button: document.querySelector('button')!.getBoundingClientRect()
            .right,
          end: pre.getBoundingClientRect().bottom - block.bottom,
          scrolled: pre.scrollTop,
        };
      });
      await browser.close();
      expect(seen.height).toBe(200);
      expect(seen.button).toBeLessThan(390);
      expect(seen.end).toBeLessThanOrEqual(0);
      expect(seen.scrolled).toBeGreaterThan(100);
    },
  );

  it.skipIf(!existsSync(engine.executablePath()))(
    'wraps long lines only when asked to',
    async () => {
      const code = `Write a setlist.\n\n${'Start with a slow song. '.repeat(20)}`;
      const html = await renderToString(
        createSSRApp({
          render: () => [
            h(GTCodeBlock, { code }),
            h(GTCodeBlock, { code: code + 'x'.repeat(200), wrap: true }),
          ],
        }),
      );
      const browser = await engine.launch();
      const page = await browser.newPage({
        viewport: { width: 390, height: 600 },
      });
      await page.setContent(`<style>body { margin: 0 } ${CSS}</style>${html}`);
      const scrolls = await page.evaluate(() =>
        [...document.querySelectorAll('pre')].map(
          pre => pre.scrollWidth > pre.clientWidth,
        ),
      );
      await browser.close();
      expect(scrolls).toEqual([true, false]);
    },
  );
});
