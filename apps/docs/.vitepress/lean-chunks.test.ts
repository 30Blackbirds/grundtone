// @vitest-environment node
import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { writeMissingLeanChunks } from './lean-chunks';

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'lean-chunks-'));
});
afterEach(() => rmSync(dir, { recursive: true }));

it('adds a lean chunk for each page and keeps the ones that exist', () => {
  const files = {
    'a.md.x-1_Y.js': 'a',
    'b.md.abc.js': 'b',
    'b.md.abc.lean.js': 'b lean',
    'app.abc.js': 'app',
  };
  for (const [name, code] of Object.entries(files)) {
    writeFileSync(join(dir, name), code);
  }

  writeMissingLeanChunks(dir);

  expect(readdirSync(dir).sort()).toEqual(
    [...Object.keys(files), 'a.md.x-1_Y.lean.js'].sort(),
  );
  expect(readFileSync(join(dir, 'a.md.x-1_Y.lean.js'), 'utf8')).toBe('a');
  expect(readFileSync(join(dir, 'b.md.abc.lean.js'), 'utf8')).toBe('b lean');
});
