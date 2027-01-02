// @vitest-environment node
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build, type Rollup } from 'vite';
import { describe, expect, it } from 'vitest';

// A page must get only the components it uses, not the rich text editor as
// well. Measured on the BUILT package (dist/index.js), as consumers do.
const entry = fileURLToPath(new URL('../dist/index.js', import.meta.url));

/** The script of a page that uses `name`, without Vue. */
async function pageWith(name: string): Promise<string> {
  const result = (await build({
    configFile: false,
    logLevel: 'error',
    plugins: [
      {
        name: 'page',
        enforce: 'pre',
        resolveId: id => (id === 'page.js' ? '\0page.js' : null),
        load: id =>
          id === '\0page.js'
            ? `import { ${name} } from ${JSON.stringify(entry)}; console.log(${name});`
            : null,
      },
    ],
    build: {
      write: false,
      rollupOptions: { input: 'page.js', external: ['vue'] },
    },
  })) as Rollup.RollupOutput;
  return result.output
    .map(file => (file.type === 'chunk' ? file.code : ''))
    .join('');
}

describe.skipIf(!existsSync(entry))('a page with one component', () => {
  it('does not get the editor', async () => {
    const page = await pageWith('GTButton');
    expect(page).toContain('aria-busy');
    expect(page).not.toContain('ProseMirror');
    expect(page.length).toBeLessThan(20_000);
  }, 30_000);

  it('gets the editor when it uses it', async () => {
    expect(await pageWith('GTRichText')).toContain('ProseMirror');
  }, 30_000);
});
