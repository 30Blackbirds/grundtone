import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

// Type-level test: compiles test/types/*.typecheck.ts with tsc and requires no
// diagnostic in those files. Diagnostics in src/ (pulled in through imports)
// are not this test's concern.
const pkg = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tsc = resolve(pkg, '../../node_modules/typescript/bin/tsc');
// It starts a whole compiler: about 4 s, and past the 5 s default on a busy machine.
const TIMEOUT = 60_000;

describe('ModuleOptions types', () => {
  it(
    'accepts the return value of createTheme() as `theme`, uncast',
    () => {
      const run = spawnSync(
        process.execPath,
        [tsc, '-p', 'tsconfig.typecheck.json', '--pretty', 'false'],
        { cwd: pkg, encoding: 'utf8' },
      );
      const own = `${run.stdout}${run.stderr}`
        .split('\n')
        .filter(line => line.startsWith('test/types/'));
      expect(own).toEqual([]);
    },
    TIMEOUT,
  );
});
