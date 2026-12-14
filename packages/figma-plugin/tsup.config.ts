import { defineConfig } from 'tsup';

// Figma loads one self-contained script, so @grundtone/core is bundled in at
// build time. The sandbox has no module loader and no network by default.
export default defineConfig({
  entry: { code: 'src/code.ts' },
  format: ['iife'],
  target: 'es2017',
  platform: 'neutral',
  noExternal: ['@grundtone/core'],
  external: ['vue'],
  clean: true,
  minify: false,
  sourcemap: false,
  outExtension: () => ({ js: '.js' }),
});
