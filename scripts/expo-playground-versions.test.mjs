import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const manifest = path =>
  JSON.parse(readFileSync(join(root, path, 'package.json'), 'utf8'));
const playground = manifest('apps/playground/expo').dependencies;
const library = manifest('packages/react-native').devDependencies;

// The versions that the installed Expo release is made for.
const wanted = createRequire(join(root, 'apps/playground/expo/package.json'))(
  'expo/bundledNativeModules.json',
);
const minor = range => range.replace(/^[~^]/, '').split('.', 2).join('.');

describe('versions in the Expo playground', () => {
  it.each(Object.keys(playground).filter(name => name in wanted))(
    '%s is one that Expo works with',
    name => {
      expect(minor(playground[name])).toBe(minor(wanted[name]));
    },
  );

  // Two copies of React in one app break every hook.
  it.each(Object.keys(library).filter(name => name in playground))(
    '%s is the same in @grundtone/react-native',
    name => {
      expect(library[name]).toBe(playground[name]);
    },
  );
});
