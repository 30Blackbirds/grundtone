import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const PAGE_CHUNK = /\.md\.[\w-]+(?=\.js$)/;

/**
 * Write the `.lean.js` page chunks the build left out.
 *
 * VitePress 1.x requests `<page>.lean.js` on the first page load. It creates
 * those files by assigning to the Rollup bundle, which Rolldown (Vite 8)
 * ignores, so every first page load got a 404 and the page could stay without
 * JavaScript. The full chunk has the same exports and renders the same page.
 */
export function writeMissingLeanChunks(assetsDir: string) {
  for (const file of readdirSync(assetsDir)) {
    if (!PAGE_CHUNK.test(file)) continue;
    const lean = join(assetsDir, file.replace(/\.js$/, '.lean.js'));
    if (!existsSync(lean)) copyFileSync(join(assetsDir, file), lean);
  }
}
