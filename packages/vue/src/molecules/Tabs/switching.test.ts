// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bands } from '../../../../../fixtures/rockfaker';
import { bundle, engines, pathFrom } from '../../../test/browser';

// What is below the tabs while the panel changes. Only a browser has layout and
// transitions, and it reads the BUILT CSS (dist/index.css), as consumers do.
const CSS = readFileSync(
  fileURLToPath(new URL('../../../dist/index.css', import.meta.url)),
  'utf8',
);
const file = pathFrom(import.meta.url);
const ENTRY = `
  import { createApp, h } from 'vue';
  import GTTabs from '${file('./Tabs.vue')}';
  import GTTabPanel from '${file('./TabPanel.vue')}';
  const heights = { a: 400, b: 200 };
  const ids = Object.keys(heights);
  createApp({
    render: () => [
      h(GTTabs, { tabs: ids.map(id => ({ id, label: id })) }, () =>
        ids.map(id => h(GTTabPanel, { id }, () =>
          h('div', { style: 'height:' + heights[id] + 'px' }, '${bands[0].name}')))),
      h('p', { id: 'below' }, 'Below'),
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
    console.warn(`switching.test.ts: ${name} is not installed, SKIPPED.`);

  describe.skipIf(!installed)(`changing the panel in ${name}`, () => {
    let browser: Browser;
    beforeAll(async () => {
      browser = await engine.launch();
    });
    afterAll(async () => {
      await browser?.close();
    });

    it('moves what is below once, and shows one panel at a time', async () => {
      const page = await browser.newPage();
      await page.setContent(`<style>${CSS}</style><div id="app"></div>`);
      await page.addScriptTag({ content: script });
      // In every frame, for longer than the new panel takes to slide in.
      const seen = await page.evaluate(`(async () => {
        const frames = [];
        let slid = false;
        document.getElementById('tab-b').click();
        await Promise.resolve();
        const panel = document.getElementById('panel-b');
        const end = performance.now() + 400;
        while (performance.now() < end) {
          await new Promise(requestAnimationFrame);
          frames.push([
            document.getElementById('below').getBoundingClientRect().top,
            document.querySelectorAll('[role="tabpanel"]').length,
          ].join());
          slid ||= Number(getComputedStyle(panel).opacity) < 1;
        }
        return { slid, different: [...new Set(frames)] };
      })()`);
      const { slid, different } = seen as {
        slid: boolean;
        different: string[];
      };
      expect(slid).toBe(true);
      expect(different).toHaveLength(1);
      expect(different[0]).toMatch(/,1$/);
      await page.close();
    });
  });
}
