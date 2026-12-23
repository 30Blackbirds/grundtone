// @vitest-environment node
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import manifest from '../package.json';
import tsupConfig from '../tsup.config';
import { withoutBrowser } from './test/store-contract';

const areas = Object.keys(manifest.exports)
  .filter(subpath => subpath !== '.' && subpath !== './package.json')
  .map(subpath => subpath.slice('./'.length));

const load = (area: string): Promise<Record<string, unknown>> =>
  import(`./${area}/index.ts`);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('package exports', () => {
  it('has a build entry for every subpath, and the other way round', () => {
    const { entry } = tsupConfig as { entry: Record<string, string> };
    expect(Object.keys(entry).sort()).toEqual(['index', ...areas].sort());
    for (const file of Object.values(entry))
      expect(existsSync(resolve(import.meta.dirname, '..', file))).toBe(true);
  });

  it('exports everything from the root, and nothing that has no area', async () => {
    const root = await import('./index');
    const modules = await Promise.all(areas.map(load));
    const names = modules.flatMap(module => Object.keys(module));
    expect(Object.keys(root).sort()).toEqual([...names].sort());
  });

  it.each([
    ['on a server', undefined, false],
    ['in React Native', { product: 'ReactNative' }, true],
  ])('imports every subpath %s', async (_where, navigator, reactNative) => {
    withoutBrowser(navigator);
    for (const area of areas) await expect(load(area)).resolves.toBeDefined();
    const { isClient, isReactNative } = await import('./store');
    expect([isClient, isReactNative]).toEqual([false, reactNative]);
  });
});
