import { defineConfig } from 'tsup';

// One entry per area, and one subpath in `exports` for each
// (`src/package-exports.test.ts` keeps the two in step).
const areas = [
  'browser',
  'date',
  'dom',
  'format',
  'keyboard',
  'store',
  'text',
  'timing',
  'validation',
];

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    ...Object.fromEntries(areas.map(area => [area, `src/${area}/index.ts`])),
  },
  format: ['cjs', 'esm'],
  dts: true,
  // Shared chunks in both formats: `generateId` counts in module state, and a
  // copy per entry would hand out the same id twice.
  splitting: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
});
