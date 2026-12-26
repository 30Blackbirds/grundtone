import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { chromium, webkit } from 'playwright';
import { build, type Rollup } from 'vite';

/** The browsers that tests of real focus and pointers run in. */
export const engines = { chromium, webkit };

/** Absolute path of a file next to the test, for an import in its page. */
export const pathFrom = (base: string) => (file: string) =>
  fileURLToPath(new URL(file, base)).replaceAll('\\', '/');

const ENTRY_ID = pathFrom(import.meta.url)('./entry.virtual.js');

/** One script of `entry`, source that imports components by absolute path. */
export async function bundle(entry: string): Promise<string> {
  const result = (await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [
      {
        name: 'test-entry',
        enforce: 'pre',
        resolveId: id => (id.endsWith('test-entry.js') ? ENTRY_ID : null),
        load(id) {
          if (id === ENTRY_ID) return entry;
          // The styles play no part here and need the build's Sass set-up.
          return id.includes('type=style') ? '' : null;
        },
      },
      vue(),
    ],
    build: {
      write: false,
      minify: false,
      lib: { entry: 'test-entry.js', formats: ['iife'], name: 'Entry' },
    },
  })) as Rollup.RollupOutput[];
  return result[0]!.output[0].code;
}
